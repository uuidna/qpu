# SPDX-License-Identifier: Apache-2.0
"""The transport's contract: one tools/call out, the service's answer back untouched."""

from __future__ import annotations

import os
import unittest
from unittest import mock

from _stub import Stub

from cirq_qpu.transport import call, call_batch, close_connections, discover_capacity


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

    def test_sequential_calls_reuse_keep_alive_connection(self):
        close_connections()
        try:
            with Stub() as stub:
                for index in range(3):
                    self.assertEqual(call("circuit", {"i": index}, endpoint=stub.url)["structuredContent"], {"ok": True})
            self.assertEqual(len(stub.requests), 3)
            self.assertEqual(stub.connections, 1)
        finally:
            close_connections()

    def test_call_batch_empty_returns_empty_list(self):
        self.assertEqual(call_batch([]), [])

    def test_call_batch_runs_wave_in_order(self):
        items = [("circuit", {"index": i}) for i in range(4)]
        with Stub() as stub:
            replies = call_batch(items, endpoint=stub.url, max_workers=4)
        self.assertEqual(len(replies), 4)
        self.assertTrue(all(reply["structuredContent"] == {"ok": True} for reply in replies))
        received = sorted(req["params"]["arguments"]["index"] for req in stub.requests)
        self.assertEqual(received, [0, 1, 2, 3])

    def test_discover_capacity_queries_metrics_without_fixed_ceiling(self):
        reply = {"structuredContent": {"register": {"bits": 128, "fixed": 6, "free": 122}, "unlimited": True}}
        with Stub(reply) as stub:
            result = discover_capacity(endpoint=stub.url)
        self.assertEqual(result, reply)
        self.assertEqual(stub.requests[0]["params"], {"name": "metrics", "arguments": {}})


if __name__ == "__main__":
    unittest.main()
