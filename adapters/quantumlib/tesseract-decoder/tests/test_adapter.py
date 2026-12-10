# SPDX-License-Identifier: Apache-2.0
"""The tesseract-decoder adapter, built and run: the Stim circuit text is what the service receives."""

from __future__ import annotations

import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

from _stub import DEFAULT_REPLY, Stub

HERE = Path(__file__).resolve().parents[1]
KEY = "stim"
CIRCUIT = "H 0\nCNOT 0 1\nM 0 1"


class Adapter(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.binary = os.path.join(cls.tmp.name, "passthrough")
        command = ["c++", "-std=c++17", "-Wall", "-Wextra", "-Werror", "-Iinclude"]
        command += ["src/qpu_transport.cpp", "tests/passthrough_main.cpp", "-o", cls.binary, "-lcurl"]
        built = subprocess.run(command, cwd=HERE, capture_output=True, text=True)
        if built.returncode != 0:
            raise AssertionError(f"the adapter does not build:\n{built.stderr}")

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def passthrough(self, endpoint: str, params: str, text: str, env=None):
        return subprocess.run(
            [self.binary, endpoint, params], input=text, capture_output=True, text=True, timeout=30, env=env
        )

    def test_sends_circuit_text_and_prints_reply(self):
        with Stub() as stub:
            ran = self.passthrough(stub.url, '{"repetitions":5}', CIRCUIT)
        self.assertEqual(ran.returncode, 0, ran.stderr)
        self.assertEqual(stub.requests[0]["method"], "tools/call")
        self.assertEqual(stub.requests[0]["params"], {"name": "circuit", "arguments": {"repetitions": 5, KEY: CIRCUIT}})
        self.assertEqual(json.loads(ran.stdout), {"jsonrpc": "2.0", "id": 1, "result": DEFAULT_REPLY})

    def test_text_with_quotes_backslashes_and_tabs_round_trips(self):
        text = 'H 0 # "a\\b"\tend\nM 0'
        with Stub() as stub:
            ran = self.passthrough(stub.url, "{}", text)
        self.assertEqual(ran.returncode, 0, ran.stderr)
        self.assertEqual(stub.requests[0]["params"]["arguments"], {KEY: text})

    def test_native_member_wins(self):
        with Stub() as stub:
            self.passthrough(stub.url, '{"%s":"other"}' % KEY, CIRCUIT)
        self.assertEqual(stub.requests[0]["params"]["arguments"], {KEY: CIRCUIT})

    def test_sse_framed_reply_is_printed_without_its_framing(self):
        with Stub(sse=True) as stub:
            ran = self.passthrough(stub.url, "{}", CIRCUIT)
        self.assertEqual(json.loads(ran.stdout), {"jsonrpc": "2.0", "id": 1, "result": DEFAULT_REPLY})

    def test_the_answer_is_the_event_that_carries_it_whatever_the_stream_sends_first(self):
        progress = {"jsonrpc": "2.0", "method": "notifications/progress", "params": {"message": 'the "result" is pending, no "error"'}}
        with Stub(sse=True, before=[progress]) as stub:
            ran = self.passthrough(stub.url, "{}", CIRCUIT)
        self.assertEqual(ran.returncode, 0, ran.stderr)
        self.assertEqual(json.loads(ran.stdout), {"jsonrpc": "2.0", "id": 1, "result": DEFAULT_REPLY})

    def test_http_error_exits_nonzero(self):
        with Stub(status=500) as stub:
            ran = self.passthrough(stub.url, "{}", CIRCUIT)
        self.assertEqual(ran.returncode, 1)
        self.assertIn("500", ran.stderr)

    def test_explicit_endpoint_beats_environment(self):
        with Stub() as from_env, Stub() as explicit:
            env = dict(os.environ, QPU_MCP_URL=from_env.url)
            self.passthrough(explicit.url, "{}", CIRCUIT, env=env)
            self.assertEqual((len(from_env.requests), len(explicit.requests)), (0, 1))
            self.passthrough("", "{}", CIRCUIT, env=env)
            self.assertEqual((len(from_env.requests), len(explicit.requests)), (1, 1))

    @unittest.skipUnless(os.environ.get("QPU_LIVE") == "1", "set QPU_LIVE=1 to call the live service")
    def test_live(self):
        ran = self.passthrough("", "{}", CIRCUIT)
        self.assertEqual(ran.returncode, 0, ran.stderr)
        self.assertIn("result", json.loads(ran.stdout))


if __name__ == "__main__":
    unittest.main()
