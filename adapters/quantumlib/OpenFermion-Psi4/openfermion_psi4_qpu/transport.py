# SPDX-License-Identifier: Apache-2.0
"""MCP tools/call over HTTP with thread-local keep-alive pooling and concurrent wave fan-out."""

from __future__ import annotations

import concurrent.futures
import http.client
import json
import os
import ssl
import threading
import urllib.parse
from typing import Any, Dict, List, Optional, Sequence, Tuple

DEFAULT_ENDPOINT = "https://qpu.uuidna.com/api/mcp"
USER_AGENT = "quantumlib-qpu-adapter"

_POOL = threading.local()
_SSL_CONTEXT: Optional[ssl.SSLContext] = None
_SSL_LOCK = threading.Lock()


def _ssl_context() -> ssl.SSLContext:
    global _SSL_CONTEXT
    if _SSL_CONTEXT is None:
        with _SSL_LOCK:
            if _SSL_CONTEXT is None:
                _SSL_CONTEXT = ssl.create_default_context()
    return _SSL_CONTEXT


def _pool_map() -> Dict[Tuple[str, str, int, Optional[float]], http.client.HTTPConnection]:
    connections = getattr(_POOL, "connections", None)
    if connections is None:
        connections = {}
        _POOL.connections = connections
    return connections


def close_connections() -> None:
    """Close and discard all pooled HTTP(S) connections held by the current thread."""
    connections = _pool_map()
    for conn in list(connections.values()):
        try:
            conn.close()
        except OSError:
            pass
    connections.clear()


def _parse_endpoint(url: str) -> Tuple[str, str, int, str]:
    parsed = urllib.parse.urlsplit(url)
    if parsed.scheme not in ("https", "http") or not parsed.hostname:
        raise ValueError(f"the endpoint must be an http(s) URL, got {url!r}")
    port = parsed.port if parsed.port is not None else (443 if parsed.scheme == "https" else 80)
    path = parsed.path or "/"
    if parsed.query:
        path = f"{path}?{parsed.query}"
    return parsed.scheme, parsed.hostname, port, path


def _new_connection(scheme: str, host: str, port: int, timeout: Optional[float]) -> http.client.HTTPConnection:
    kwargs: Dict[str, Any] = {} if timeout is None else {"timeout": timeout}
    if scheme == "https":
        return http.client.HTTPSConnection(host, port, context=_ssl_context(), **kwargs)
    return http.client.HTTPConnection(host, port, **kwargs)


def _answer(body: str) -> Any:
    """The JSON-RPC answer in a reply body: the body itself when it is plain JSON, else the first event of the stream
    that carries a result or an error. A stream may send other messages first, and they are not the answer."""
    events = [line[len("data:"):] for line in body.splitlines() if line.startswith("data:")]
    if not events:
        return json.loads(body)
    for text in events:
        try:
            message = json.loads(text)
        except ValueError:
            continue
        if isinstance(message, dict) and ("result" in message or "error" in message):
            return message
    return {}


def _send_once(
    key: Tuple[str, str, int, Optional[float]],
    path: str,
    data: bytes,
    headers: Dict[str, str],
) -> Tuple[int, str, bool]:
    scheme, host, port, timeout = key
    pool = _pool_map()
    reused = key in pool
    conn = pool.get(key)
    if conn is None:
        conn = _new_connection(scheme, host, port, timeout)
        pool[key] = conn
    try:
        conn.request("POST", path, body=data, headers=headers)
        response = conn.getresponse()
        raw = response.read()
        status = response.status
        will_close = response.will_close
    except (http.client.RemoteDisconnected, http.client.BadStatusLine, ConnectionResetError, BrokenPipeError):
        pool.pop(key, None)
        try:
            conn.close()
        except OSError:
            pass
        if not reused:
            raise
        conn = _new_connection(scheme, host, port, timeout)
        pool[key] = conn
        conn.request("POST", path, body=data, headers=headers)
        response = conn.getresponse()
        raw = response.read()
        status = response.status
        will_close = response.will_close
    if will_close:
        pool.pop(key, None)
        try:
            conn.close()
        except OSError:
            pass
    return status, raw.decode("utf-8", errors="replace"), will_close


def call(tool: str, arguments: Dict[str, Any], *, endpoint: Optional[str] = None, timeout: Optional[float] = None) -> Dict[str, Any]:
    """Call one tool of the service and return its `result` exactly as the service sent it.

    The endpoint is the argument when given, else the QPU_MCP_URL environment variable, else DEFAULT_ENDPOINT.
    Raises RuntimeError when the request fails, the status is 400 or above, or the service answers a JSON-RPC error.
    """
    url = endpoint or os.environ.get("QPU_MCP_URL") or DEFAULT_ENDPOINT
    if not url.startswith(("https://", "http://")):
        raise ValueError(f"the endpoint must be an http(s) URL, got {url!r}")
    scheme, host, port, path = _parse_endpoint(url)
    payload = {"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": tool, "arguments": arguments}}
    data = json.dumps(payload).encode("utf-8")
    headers = {
        "content-type": "application/json",
        "accept": "application/json, text/event-stream",
        "user-agent": USER_AGENT,
        "connection": "keep-alive",
    }
    key = (scheme, host, port, timeout)
    try:
        status, body, _ = _send_once(key, path, data, headers)
    except (http.client.HTTPException, OSError) as error:
        pool = _pool_map()
        dead = pool.pop(key, None)
        if dead is not None:
            try:
                dead.close()
            except OSError:
                pass
        raise RuntimeError(f"request failed calling {tool}: {error}") from error
    if status >= 400:
        raise RuntimeError(f"HTTP {status} calling {tool}: {body}")
    envelope = _answer(body)
    if "error" in envelope:
        error = envelope["error"]
        message = error.get("message", error) if isinstance(error, dict) else error
        raise RuntimeError(f"{tool}: {message}")
    if "result" not in envelope:
        raise RuntimeError(f"{tool}: the service answered neither a result nor an error")
    return envelope["result"]


def call_batch(
    calls: Sequence[Tuple[str, Dict[str, Any]]],
    *,
    endpoint: Optional[str] = None,
    timeout: Optional[float] = None,
    max_workers: Optional[int] = None,
) -> List[Dict[str, Any]]:
    """Run a wave of `(tool, arguments)` pairs concurrently and return their results in input order."""
    items = list(calls)
    if not items:
        return []
    if len(items) == 1:
        tool, arguments = items[0]
        return [call(tool, arguments, endpoint=endpoint, timeout=timeout)]
    workers = max(1, max_workers if max_workers is not None else min(len(items), 16))
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as executor:
        futures = [
            executor.submit(call, tool, arguments, endpoint=endpoint, timeout=timeout)
            for tool, arguments in items
        ]
        return [future.result() for future in futures]


def discover_capacity(*, endpoint: Optional[str] = None, timeout: Optional[float] = None) -> Dict[str, Any]:
    """Query the live service for its dynamic register capacity without any local fixed ceiling."""
    return call("metrics", {}, endpoint=endpoint, timeout=timeout)
