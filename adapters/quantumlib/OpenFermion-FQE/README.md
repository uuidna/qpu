# OpenFermion-FQE adapter for the qpu service

Passes the `FermionOperator` of a Hamiltonian to the qpu service's `chemistry-simulation` tool, exactly as OpenFermion
prints it, and returns the service's answer unchanged. It holds no logic of its own: OpenFermion prints, the service
computes.

## Use

```python
from openfermion import FermionOperator
from openfermion_fqe_qpu import run

hopping = FermionOperator("0^ 1", 1.0) + FermionOperator("1^ 0", 1.0)
answer = run(hopping)
```

Keyword arguments are forwarded as the tool's own parameters. The endpoint is the `endpoint=` argument, else the
`QPU_MCP_URL` environment variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or an error from the
service, raises `RuntimeError` carrying the service's message.

The adapter imports `openfermion`, the library that owns the operator type, and not `fqe`: the operator an FQE
Hamiltonian is built from is passed the same way.

## Test

```bash
python -m unittest discover -s tests
```

The tests need `openfermion` and run against a local stub, so they call nothing outside this machine. `QPU_LIVE=1`
adds one call to the live service.

## Licence

This adapter is licensed under Apache-2.0 ([LICENSE](../LICENSE)). The qpu service, its source and everything it
returns are licensed CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](../NOTICE)).
