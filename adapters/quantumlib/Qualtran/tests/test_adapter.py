# SPDX-License-Identifier: Apache-2.0
"""The Qualtran adapter passes a bloq through: its Cirq circuit, as cirq.to_json writes it, is what the service receives."""

from __future__ import annotations

import json
import os
import unittest

from _stub import Stub

try:
    import qualtran
except ImportError:
    qualtran = None

if qualtran:
    import cirq
    from qualtran.bloqs.basic_gates import Hadamard, Toffoli

    from qualtran_qpu import run


def named(*names):
    return [cirq.NamedQubit(name) for name in names]


@unittest.skipUnless(qualtran, "needs the qualtran library")
class Adapter(unittest.TestCase):
    def test_sends_the_bloqs_cirq_circuit_and_returns_reply_unchanged(self):
        native = Hadamard()
        reply = {"structuredContent": {"circuits": []}, "_meta": {"proof": {"answer": {"address": "a"}}}}
        with Stub(reply) as stub:
            got = run(native, endpoint=stub.url, qubits=1)
        self.assertEqual(
            stub.requests[0]["params"],
            {
                "name": "fault-tolerant-design",
                "arguments": {"qubits": 1, "cirq": cirq.to_json(native.as_composite_bloq().to_cirq_circuit().unfreeze())},
            },
        )
        self.assertEqual(got, reply)

    def test_the_sent_text_reads_back_as_the_bloqs_gates(self):
        cases = [
            (Hadamard(), cirq.Circuit(cirq.H(*named("q")))),
            (Toffoli(), cirq.Circuit(cirq.TOFFOLI(*named("ctrl[0]", "ctrl[1]", "target")))),
        ]
        for native, expected in cases:
            with self.subTest(bloq=str(native)):
                with Stub() as stub:
                    run(native, endpoint=stub.url)
                sent = stub.requests[0]["params"]["arguments"]["cirq"]
                self.assertEqual(json.loads(sent)["cirq_type"], "Circuit")
                self.assertEqual(cirq.read_json(json_text=sent), expected)

    def test_native_argument_wins_over_param_of_same_name(self):
        native = Hadamard()
        with Stub() as stub:
            run(native, endpoint=stub.url, cirq="other")
        self.assertEqual(
            stub.requests[0]["params"]["arguments"],
            {"cirq": cirq.to_json(native.as_composite_bloq().to_cirq_circuit().unfreeze())},
        )

    def test_rejects_a_cirq_circuit_before_any_request(self):
        with Stub() as stub:
            with self.assertRaises(TypeError):
                run(cirq.Circuit(cirq.H(*named("q"))), endpoint=stub.url)
        self.assertEqual(stub.requests, [])

    @unittest.skipUnless(os.environ.get("QPU_LIVE") == "1", "set QPU_LIVE=1 to call the live service")
    def test_live(self):
        self.assertIn("structuredContent", run(Hadamard()))


if __name__ == "__main__":
    unittest.main()
