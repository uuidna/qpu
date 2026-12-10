# SPDX-License-Identifier: Apache-2.0
"""chromobius to the qpu service: a stim.Circuit goes out exactly as stim prints it."""

from __future__ import annotations

from typing import Any, Dict, Optional

import stim

from .transport import call


def run(circuit: stim.Circuit, *, endpoint: Optional[str] = None, **params: Any) -> Dict[str, Any]:
    """Send the circuit to the service's `circuit` tool and return its answer unchanged.

    Nothing is removed from the circuit: noise and detector instructions go out as written, and the service decides
    whether it accepts them. Keyword arguments are forwarded as the tool's own parameters.
    """
    if not isinstance(circuit, stim.Circuit):
        raise TypeError(f"expected a stim.Circuit, got {type(circuit).__name__}")
    return call("circuit", {**params, "stim": str(circuit)}, endpoint=endpoint)
