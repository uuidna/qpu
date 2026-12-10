# SPDX-License-Identifier: Apache-2.0
"""qchack-2021-challenge to the qpu service: a solution's cirq.Circuit goes out exactly as cirq.to_json writes it."""

from __future__ import annotations

from typing import Any, Dict, Optional

import cirq

from .transport import call


def run(circuit: cirq.Circuit, *, endpoint: Optional[str] = None, **params: Any) -> Dict[str, Any]:
    """Send the solution's circuit to the service's `circuit` tool and return its answer unchanged.

    Keyword arguments are forwarded as the tool's own parameters, for example `repetitions=100`.
    """
    if not isinstance(circuit, cirq.Circuit):
        raise TypeError(f"expected a cirq.Circuit, got {type(circuit).__name__}")
    return call("circuit", {**params, "cirq": cirq.to_json(circuit)}, endpoint=endpoint)
