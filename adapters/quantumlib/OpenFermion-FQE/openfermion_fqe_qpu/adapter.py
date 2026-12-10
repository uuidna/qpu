# SPDX-License-Identifier: Apache-2.0
"""OpenFermion-FQE to the qpu service: the FermionOperator of a Hamiltonian goes out exactly as OpenFermion prints it."""

from __future__ import annotations

from typing import Any, Dict, Optional

import openfermion

from .transport import call


def run(operator: openfermion.FermionOperator, *, endpoint: Optional[str] = None, **params: Any) -> Dict[str, Any]:
    """Send the operator to the service's `chemistry-simulation` tool and return its answer unchanged.

    Keyword arguments are forwarded as the tool's own parameters, for example `steps=8`.
    """
    if not isinstance(operator, openfermion.FermionOperator):
        raise TypeError(f"expected an openfermion.FermionOperator, got {type(operator).__name__}")
    return call("chemistry-simulation", {**params, "fermion": str(operator)}, endpoint=endpoint)
