# SPDX-License-Identifier: Apache-2.0
"""TypedUnits to the qpu service: a length goes out as the number of ångström tunits converts it to."""

from __future__ import annotations

from typing import Any, Dict, Optional

import tunits

from .transport import call


def run(bond_length: tunits.Value, *, endpoint: Optional[str] = None, **params: Any) -> Dict[str, Any]:
    """Send a bond length to the service's `chemistry-simulation` tool and return its answer unchanged.

    The service reads the length in ångström. tunits does the conversion, and tunits refuses a value that is not a
    length. Keyword arguments are forwarded as the tool's own parameters, for example `steps=8`.
    """
    if not isinstance(bond_length, tunits.Value):
        raise TypeError(f"expected a tunits.Value, got {type(bond_length).__name__}")
    return call("chemistry-simulation", {**params, "bond_length": bond_length[tunits.angstrom]}, endpoint=endpoint)
