# SPDX-License-Identifier: Apache-2.0
"""A local stand-in for the service: it records each request and answers one fixed JSON-RPC reply.

With `sse=True` the reply is framed as an event stream, after one event for each message in `before`."""

from __future__ import annotations

import json
import socket
import socketserver
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Optional

DEFAULT_REPLY = {"content": [{"type": "text", "text": "{}"}], "structuredContent": {"ok": True}}


class _Server(ThreadingHTTPServer):
    """A ThreadingHTTPServer that binds without the reverse name lookup HTTPServer makes; a loopback stub needs no name."""

    daemon_threads = True
    allow_reuse_address = True

    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]


class Stub:
    """`with Stub(reply) as stub:` serves at `stub.url`; `stub.requests` holds the parsed bodies it received."""

    def __init__(
        self,
        reply: Optional[dict] = None,
        *,
        status: int = 200,
        sse: bool = False,
        rpc_error: Optional[dict] = None,
        before: Optional[list] = None,
    ):
        self.reply = DEFAULT_REPLY if reply is None else reply
        self.status = status
        self.sse = sse
        self.rpc_error = rpc_error
        self.before = before or []
        self.requests: list = []
        self.bodies: list = []
        self.headers: list = []
        self.connections: int = 0
        self._lock = threading.Lock()
        stub = self

        class Handler(BaseHTTPRequestHandler):
            protocol_version = "HTTP/1.1"

            def setup(self):
                super().setup()
                self.request.settimeout(5.0)
                with stub._lock:
                    stub.connections += 1

            def handle(self):
                try:
                    super().handle()
                except (socket.timeout, TimeoutError, ConnectionResetError, BrokenPipeError):
                    pass

            def do_POST(self):
                raw = self.rfile.read(int(self.headers.get("content-length", "0"))).decode("utf-8")
                try:
                    parsed = json.loads(raw)
                except ValueError:
                    parsed = None
                hdrs = {key.lower(): value for key, value in self.headers.items()}
                with stub._lock:
                    stub.bodies.append(raw)
                    stub.requests.append(parsed)
                    stub.headers.append(hdrs)
                envelope = {"jsonrpc": "2.0", "id": 1}
                if stub.rpc_error is not None:
                    envelope["error"] = stub.rpc_error
                else:
                    envelope["result"] = stub.reply
                text = json.dumps(envelope)
                events = [json.dumps(message) for message in stub.before] + [text]
                framed = "".join(f"event: message\ndata: {event}\n\n" for event in events)
                body = (framed if stub.sse else text).encode("utf-8")
                self.send_response(stub.status)
                self.send_header("content-type", "text/event-stream" if stub.sse else "application/json")
                self.send_header("content-length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, *args):
                pass

        self._server = _Server(("127.0.0.1", 0), Handler)
        self.url = f"http://127.0.0.1:{self._server.server_port}/api/mcp"
        self._thread = threading.Thread(target=self._server.serve_forever, daemon=True)

    def __enter__(self):
        self._thread.start()
        return self

    def __exit__(self, *exc):
        self._server.shutdown()
        self._server.server_close()
        self._thread.join()
