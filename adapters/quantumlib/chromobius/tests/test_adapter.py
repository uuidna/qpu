# SPDX-License-Identifier: Apache-2.0
"""The chromobius adapter passes a Stim circuit through: what stim prints is what the service receives."""

from __future__ import annotations

import os
import unittest

import stim
from _stub import Stub

from chromobius_qpu import run


def circuit() -> stim.Circuit:
    return stim.Circuit("H 0\nCNOT 0 1\nM 0 1")


class Adapter(unittest.TestCase):
    def test_sends_the_circuit_as_stim_prints_it_and_returns_reply_unchanged(self):
        native = circuit()
        reply = {"structuredContent": {"qubits": 2}, "_meta": {"proof": {"answer": {"address": "a"}}}}
        with Stub(reply) as stub:
            got = run(native, endpoint=stub.url, repetitions=5)
        self.assertEqual(
            stub.requests[0]["params"],
            {"name": "circuit", "arguments": {"repetitions": 5, "stim": str(native)}},
        )
        self.assertEqual(stub.requests[0]["params"]["arguments"]["stim"], "H 0\nCX 0 1\nM 0 1")
        self.assertEqual(got, reply)

    def test_noise_and_detectors_go_out_untouched(self):
        native = stim.Circuit("X_ERROR(0.125) 0\nM 0\nDETECTOR rec[-1]")
        with Stub() as stub:
            run(native, endpoint=stub.url)
        self.assertEqual(
            stub.requests[0]["params"]["arguments"], {"stim": "X_ERROR(0.125) 0\nM 0\nDETECTOR rec[-1]"}
        )

    def test_native_argument_wins_over_param_of_same_name(self):
        native = circuit()
        with Stub() as stub:
            run(native, endpoint=stub.url, stim="other")
        self.assertEqual(stub.requests[0]["params"]["arguments"], {"stim": str(native)})

    def test_rejects_text_before_any_request(self):
        with Stub() as stub:
            with self.assertRaises(TypeError):
                run("H 0", endpoint=stub.url)
        self.assertEqual(stub.requests, [])

    @unittest.skipUnless(os.environ.get("QPU_LIVE") == "1", "set QPU_LIVE=1 to call the live service")
    def test_live(self):
        self.assertIn("structuredContent", run(circuit()))


if __name__ == "__main__":
    unittest.main()
