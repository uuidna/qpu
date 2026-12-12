# OpenFermion-PySCF adapter for the qpu service

Passes a molecule computed with PySCF to the qpu service's `chemistry-simulation` tool as its fermion operator,
exactly as OpenFermion prints it, and returns the service's answer unchanged. It holds no logic of its own:
OpenFermion derives the operator from the molecule's own integrals and prints it, the service computes.

## Use

```python
import os, openfermion
from openfermion_pyscf_qpu import run

data = os.path.join(openfermion.config.DATA_DIRECTORY, "H2_sto-3g_singlet_0.7414")
molecule = openfermion.MolecularData(filename=data)
molecule.load()
answer = run(molecule)
```

Keyword arguments are forwarded as the tool's own parameters. The endpoint is the `endpoint=` argument, else the
`QPU_MCP_URL` environment variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or an error from the
service, raises `RuntimeError` carrying the service's message.

The example loads the hydrogen molecule OpenFermion ships. The adapter takes any `MolecularData` that holds its
integrals, which is what `openfermionpyscf.run_pyscf` returns.

Not yet verified: a molecule freshly computed by PySCF. The tests use the shipped data file and do not need PySCF.

## Test

```bash
python -m unittest discover -s tests
```

The tests need `openfermion` and run against a local stub, so they call nothing outside this machine. `QPU_LIVE=1`
adds one call to the live service.

## Licence

This adapter is licensed under Apache-2.0 ([LICENSE](../LICENSE)). The qpu service, its source and everything it
returns are licensed CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](../NOTICE)).
