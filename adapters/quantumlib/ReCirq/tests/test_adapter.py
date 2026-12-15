# SPDX-License-Identifier: Apache-2.0
"""The ReCirq adapter passes an experiment's circuit through: what cirq.to_json writes is what the service receives."""

from __future__ import annotations

import json
import os
import unittest

import cirq
from _stub import Stub

from recirq_qpu import run


def circuit() -> cirq.Circuit:
    a, b = cirq.GridQubit(0, 0), cirq.GridQubit(0, 1)
    return cirq.Circuit(cirq.H(a), cirq.CZ(a, b), cirq.measure(a, b, key="z"))


class Adapter(unittest.TestCase):
    def test_sends_cirq_to_json_and_returns_reply_unchanged(self):
        native = circuit()
        reply = {"structuredContent": {"qubits": 2}, "_meta": {"proof": {"answer": {"address": "a"}}}}
        with Stub(reply) as stub:
            got = run(native, endpoint=stub.url, repetitions=5)
        self.assertEqual(
            stub.requests[0]["params"],
            {"name": "circuit", "arguments": {"repetitions": 5, "cirq": cirq.to_json(native)}},
        )
        self.assertEqual(json.loads(stub.requests[0]["params"]["arguments"]["cirq"])["cirq_type"], "Circuit")
        self.assertEqual(got, reply)

    def test_native_argument_wins_over_param_of_same_name(self):
        native = circuit()
        with Stub() as stub:
            run(native, endpoint=stub.url, cirq="other")
        self.assertEqual(stub.requests[0]["params"]["arguments"], {"cirq": cirq.to_json(native)})

    def test_rejects_non_circuit_before_any_request(self):
        with Stub() as stub:
            with self.assertRaises(TypeError):
                run("H 0", endpoint=stub.url)
        self.assertEqual(stub.requests, [])

    @unittest.skipUnless(os.environ.get("QPU_LIVE") == "1", "set QPU_LIVE=1 to call the live service")
    def test_live(self):
        self.assertIn("structuredContent", run(circuit()))


if __name__ == "__main__":
    unittest.main()
