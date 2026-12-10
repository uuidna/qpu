# SPDX-License-Identifier: Apache-2.0
"""The TypedUnits adapter passes a length through: its value in ångström, as tunits converts it, is what the service receives."""

from __future__ import annotations

import os
import unittest

from _stub import Stub

try:
    import tunits
except ImportError:
    tunits = None

if tunits:
    from typedunits_qpu import run


@unittest.skipUnless(tunits, "needs the typedunits library (import tunits), which needs Python 3.10 or newer")
class Adapter(unittest.TestCase):
    def sent(self, stub):
        return stub.requests[0]["params"]["arguments"]

    def test_sends_the_length_in_angstrom_and_returns_reply_unchanged(self):
        reply = {"structuredContent": {"bond_length": 0.7414}, "_meta": {"proof": {"answer": {"address": "a"}}}}
        with Stub(reply) as stub:
            got = run(0.7414 * tunits.angstrom, endpoint=stub.url, steps=8)
        self.assertEqual(stub.requests[0]["params"]["name"], "chemistry-simulation")
        self.assertEqual(sorted(self.sent(stub)), ["bond_length", "steps"])
        self.assertEqual(self.sent(stub)["steps"], 8)
        self.assertAlmostEqual(self.sent(stub)["bond_length"], 0.7414, delta=1e-9)
        self.assertEqual(got, reply)

    def test_tunits_converts_other_length_units(self):
        with Stub() as stub:
            run(74.14 * tunits.pm, endpoint=stub.url)
        self.assertAlmostEqual(self.sent(stub)["bond_length"], 0.7414, delta=1e-9)

    def test_a_second_bond_length_is_refused_before_any_request(self):
        with Stub() as stub:
            with self.assertRaises(TypeError):
                run(0.7414 * tunits.angstrom, endpoint=stub.url, bond_length=9.0)
        self.assertEqual(stub.requests, [])

    def test_rejects_what_is_not_a_tunits_value_before_any_request(self):
        with Stub() as stub:
            for not_a_value in (0.7414, {tunits.angstrom: 0.7414}):
                with self.assertRaises(TypeError):
                    run(not_a_value, endpoint=stub.url)
        self.assertEqual(stub.requests, [])

    def test_a_value_that_is_not_a_length_is_refused_by_tunits_before_any_request(self):
        with Stub() as stub:
            with self.assertRaises(tunits.UnitMismatchError):
                run(3 * tunits.ns, endpoint=stub.url)
        self.assertEqual(stub.requests, [])

    @unittest.skipUnless(os.environ.get("QPU_LIVE") == "1", "set QPU_LIVE=1 to call the live service")
    def test_live(self):
        self.assertIn("structuredContent", run(0.7414 * tunits.angstrom))


if __name__ == "__main__":
    unittest.main()
