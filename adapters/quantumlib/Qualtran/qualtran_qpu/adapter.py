# SPDX-License-Identifier: Apache-2.0
"""Qualtran to the qpu service: a bloq goes out as its Cirq circuit, exactly as cirq.to_json writes it."""

from __future__ import annotations

from typing import Any, Dict, Optional

import cirq
import qualtran

from .transport import call


def run(bloq: qualtran.Bloq, *, endpoint: Optional[str] = None, **params: Any) -> Dict[str, Any]:
    """Send the bloq's Cirq circuit to the service's `fault-tolerant-design` tool and return its answer unchanged.

    Qualtran itself turns the bloq into a circuit, and Cirq unfreezes it so that it is written as a plain
    `cirq.Circuit`. Keyword arguments are forwarded as the tool's own parameters.
    """
    if not isinstance(bloq, qualtran.Bloq):
        raise TypeError(f"expected a qualtran.Bloq, got {type(bloq).__name__}")
    circuit = bloq.as_composite_bloq().to_cirq_circuit().unfreeze()
    return call("fault-tolerant-design", {**params, "cirq": cirq.to_json(circuit)}, endpoint=endpoint)
