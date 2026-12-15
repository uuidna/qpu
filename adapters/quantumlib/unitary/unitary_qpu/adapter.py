# SPDX-License-Identifier: Apache-2.0
"""unitary to the qpu service: a world's cirq.Circuit goes out exactly as cirq.to_json writes it."""

from __future__ import annotations

from typing import Any, Dict, Optional

import cirq

from .transport import call


def run(world: Any, *, endpoint: Optional[str] = None, **params: Any) -> Dict[str, Any]:
    """Send the circuit a `unitary.alpha.QuantumWorld` holds to the service's `circuit` tool; return its answer unchanged.

    Keyword arguments are forwarded as the tool's own parameters, for example `repetitions=100`.
    """
    circuit = getattr(world, "circuit", None)
    if not isinstance(circuit, cirq.Circuit):
        raise TypeError(f"expected a world whose `circuit` is a cirq.Circuit, got {type(world).__name__}")
    return call("circuit", {**params, "cirq": cirq.to_json(circuit)}, endpoint=endpoint)
