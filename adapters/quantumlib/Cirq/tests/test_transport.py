# SPDX-License-Identifier: Apache-2.0
"""The transport's contract: one tools/call out, the service's answer back untouched."""

from __future__ import annotations

import os
import unittest
from unittest import mock

from _stub import Stub

from cirq_qpu.transport import call


class Transport(unittest.TestCase):
    def test_posts_one_tools_call(self):
        with Stub() as stub:
            call("circuit", {"stim": "H 0"}, endpoint=stub.url)
        self.assertEqual(
            stub.requests,
            [{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "circuit", "arguments": {"stim": "H 0"}}}],
        )
        self.assertIn("application/json", stub.headers[0]["accept"])
        self.assertIn("text/event-stream", stub.headers[0]["accept"])
        self.assertEqual(stub.headers[0]["content-type"], "application/json")

    def test_returns_result_unchanged(self):
        reply = {
            "content": [{"type": "text", "text": "{}"}],
            "structuredContent": {"qubits": 2},
            "_meta": {"proof": {"answer": {"address": "a"}}},
        }
        with Stub(reply) as stub:
            self.assertEqual(call("circuit", {}, endpoint=stub.url), reply)

    def test_tool_refusal_is_returned_not_raised(self):
        refusal = {"isError": True, "structuredContent": {"error": "no", "code": "invalid_params"}}
        with Stub(refusal) as stub:
            self.assertEqual(call("circuit", {}, endpoint=stub.url), refusal)

    def test_rpc_error_raises_with_qpus_message(self):
        with Stub(rpc_error={"code": -32602, "message": "gate DETECTOR is not one of X"}) as stub:
            with self.assertRaises(RuntimeError) as raised:
                call("circuit", {}, endpoint=stub.url)
        self.assertIn("gate DETECTOR is not one of X", str(raised.exception))

    def test_http_error_raises_with_status(self):
        with Stub(status=500) as stub:
            with self.assertRaises(RuntimeError) as raised:
                call("circuit", {}, endpoint=stub.url)
        self.assertIn("500", str(raised.exception))

    def test_reads_sse_framed_reply(self):
        reply = {"structuredContent": {"qubits": 2}}
        with Stub(reply, sse=True) as stub:
            self.assertEqual(call("circuit", {}, endpoint=stub.url), reply)

    def test_the_answer_is_the_event_that_carries_it_whatever_the_stream_sends_first(self):
        reply = {"structuredContent": {"qubits": 2}}
        progress = {"jsonrpc": "2.0", "method": "notifications/progress", "params": {"message": 'the "result" is pending, no "error"'}}
        with Stub(reply, sse=True, before=[progress]) as stub:
            self.assertEqual(call("circuit", {}, endpoint=stub.url), reply)

    def test_explicit_endpoint_beats_environment(self):
        with Stub() as from_env, Stub() as explicit:
            with mock.patch.dict(os.environ, {"QPU_MCP_URL": from_env.url}):
                call("circuit", {"n": 1}, endpoint=explicit.url)
                self.assertEqual((len(from_env.requests), len(explicit.requests)), (0, 1))
                call("circuit", {"n": 2})
                self.assertEqual((len(from_env.requests), len(explicit.requests)), (1, 1))

    def test_rejects_an_endpoint_that_is_not_http(self):
        with self.assertRaises(ValueError):
            call("circuit", {}, endpoint="file:///etc/hosts")


if __name__ == "__main__":
    unittest.main()
