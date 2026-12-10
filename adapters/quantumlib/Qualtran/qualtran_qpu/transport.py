# SPDX-License-Identifier: Apache-2.0
"""One MCP tools/call over HTTP: the arguments go out as given, the answer comes back as sent."""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from typing import Any, Dict, Optional

DEFAULT_ENDPOINT = "https://qpu.uuidna.com/api/mcp"
USER_AGENT = "quantumlib-qpu-adapter"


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


def call(tool: str, arguments: Dict[str, Any], *, endpoint: Optional[str] = None, timeout: float = 30.0) -> Dict[str, Any]:
    """Call one tool of the service and return its `result` exactly as the service sent it.

    The endpoint is the argument when given, else the QPU_MCP_URL environment variable, else DEFAULT_ENDPOINT.
    Raises RuntimeError when the request fails, the status is 400 or above, or the service answers a JSON-RPC error.
    """
    url = endpoint or os.environ.get("QPU_MCP_URL") or DEFAULT_ENDPOINT
    if not url.startswith(("https://", "http://")):
        raise ValueError(f"the endpoint must be an http(s) URL, got {url!r}")
    payload = {"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": tool, "arguments": arguments}}
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        method="POST",
        headers={
            "content-type": "application/json",
            "accept": "application/json, text/event-stream",
            "user-agent": USER_AGENT,
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:  # the scheme is checked above
            body = response.read().decode("utf-8")
    except urllib.error.HTTPError as error:
        detail = error.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {error.code} calling {tool}: {detail}") from error
    except urllib.error.URLError as error:
        raise RuntimeError(f"request failed calling {tool}: {error.reason}") from error
    envelope = _answer(body)
    if "error" in envelope:
        error = envelope["error"]
        message = error.get("message", error) if isinstance(error, dict) else error
        raise RuntimeError(f"{tool}: {message}")
    if "result" not in envelope:
        raise RuntimeError(f"{tool}: the service answered neither a result nor an error")
    return envelope["result"]
