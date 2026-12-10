# SPDX-License-Identifier: Apache-2.0
"""The OpenFermion-FQE adapter passes a fermion operator through: what OpenFermion prints is what the service receives."""

from __future__ import annotations

import os
import unittest

from _stub import Stub
from openfermion import FermionOperator

from openfermion_fqe_qpu import run


def operator() -> FermionOperator:
    return FermionOperator("0^ 0", 1.0) + FermionOperator("1^ 1", 0.5)


class Adapter(unittest.TestCase):
    def test_sends_the_operator_as_openfermion_prints_it_and_returns_reply_unchanged(self):
        native = operator()
        reply = {"structuredContent": {"mapping": "jordan_wigner"}, "_meta": {"proof": {"answer": {"address": "a"}}}}
        with Stub(reply) as stub:
            got = run(native, endpoint=stub.url, steps=8)
        self.assertEqual(
            stub.requests[0]["params"],
            {"name": "chemistry-simulation", "arguments": {"steps": 8, "fermion": str(native)}},
        )
        sent = stub.requests[0]["params"]["arguments"]["fermion"]
        self.assertIn("[0^ 0]", sent)
        self.assertIn("[1^ 1]", sent)
        self.assertEqual(got, reply)

    def test_native_argument_wins_over_param_of_same_name(self):
        native = operator()
        with Stub() as stub:
            run(native, endpoint=stub.url, fermion="other")
        self.assertEqual(stub.requests[0]["params"]["arguments"], {"fermion": str(native)})

    def test_rejects_text_before_any_request(self):
        with Stub() as stub:
            with self.assertRaises(TypeError):
                run("1.0 [0^ 0]", endpoint=stub.url)
        self.assertEqual(stub.requests, [])

    @unittest.skipUnless(os.environ.get("QPU_LIVE") == "1", "set QPU_LIVE=1 to call the live service")
    def test_live(self):
        self.assertIn("structuredContent", run(operator()))


if __name__ == "__main__":
    unittest.main()
