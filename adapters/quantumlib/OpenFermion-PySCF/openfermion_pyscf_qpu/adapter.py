# SPDX-License-Identifier: Apache-2.0
"""OpenFermion-PySCF to the qpu service: a molecule computed with PySCF goes out as the fermion operator OpenFermion prints."""

from __future__ import annotations

from typing import Any, Dict, Optional

import openfermion

from .transport import call


def run(molecule: openfermion.MolecularData, *, endpoint: Optional[str] = None, **params: Any) -> Dict[str, Any]:
    """Send the molecule's fermion operator to the service's `chemistry-simulation` tool; return its answer unchanged.

    The operator is the one OpenFermion derives from the molecule's own integrals, printed as OpenFermion prints it.
    Keyword arguments are forwarded as the tool's own parameters, for example `steps=8`.
    """
    if not isinstance(molecule, openfermion.MolecularData):
        raise TypeError(f"expected an openfermion.MolecularData, got {type(molecule).__name__}")
    fermion = openfermion.get_fermion_operator(molecule.get_molecular_hamiltonian())
    return call("chemistry-simulation", {**params, "fermion": str(fermion)}, endpoint=endpoint)
