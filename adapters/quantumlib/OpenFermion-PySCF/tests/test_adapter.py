# SPDX-License-Identifier: Apache-2.0
"""The OpenFermion-PySCF adapter passes a molecule through: its fermion operator, as OpenFermion prints it, is what the service receives."""

from __future__ import annotations

import os
import unittest

import openfermion
from _stub import Stub
from openfermion import FermionOperator, MolecularData

from openfermion_pyscf_qpu import run


def molecule() -> MolecularData:
    """Molecular hydrogen with its integrals, from the data file OpenFermion ships."""
    loaded = MolecularData(filename=os.path.join(openfermion.config.DATA_DIRECTORY, "H2_sto-3g_singlet_0.7414"))
    loaded.load()
    return loaded


class Adapter(unittest.TestCase):
    def test_sends_the_molecules_fermion_operator_and_returns_reply_unchanged(self):
        native = molecule()
        reply = {"structuredContent": {"mapping": "jordan_wigner"}, "_meta": {"proof": {"answer": {"address": "a"}}}}
        with Stub(reply) as stub:
            got = run(native, endpoint=stub.url, steps=8)
        printed = str(openfermion.get_fermion_operator(native.get_molecular_hamiltonian()))
        self.assertEqual(
            stub.requests[0]["params"],
            {"name": "chemistry-simulation", "arguments": {"steps": 8, "fermion": printed}},
        )
        self.assertIn("[0^ 0]", stub.requests[0]["params"]["arguments"]["fermion"])
        self.assertEqual(got, reply)

    def test_native_argument_wins_over_param_of_same_name(self):
        native = molecule()
        with Stub() as stub:
            run(native, endpoint=stub.url, fermion="other")
        self.assertNotEqual(stub.requests[0]["params"]["arguments"]["fermion"], "other")

    def test_rejects_an_operator_before_any_request(self):
        with Stub() as stub:
            with self.assertRaises(TypeError):
                run(FermionOperator("0^ 0", 1.0), endpoint=stub.url)
        self.assertEqual(stub.requests, [])

    @unittest.skipUnless(os.environ.get("QPU_LIVE") == "1", "set QPU_LIVE=1 to call the live service")
    def test_live(self):
        self.assertIn("structuredContent", run(molecule()))


if __name__ == "__main__":
    unittest.main()
