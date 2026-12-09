# Qualtran adapter for the qpu service

Passes a Qualtran `Bloq` to the qpu service's `fault-tolerant-design` tool as its Cirq circuit, exactly as
`cirq.to_json` writes it, and returns the service's answer unchanged. It holds no logic of its own: Qualtran turns the
bloq into a circuit, Cirq serialises it, the service counts it.

## Use

```python
from qualtran.bloqs.basic_gates import Toffoli
from qualtran_qpu import run

answer = run(Toffoli())
```

Keyword arguments are forwarded as the tool's own parameters. The endpoint is the `endpoint=` argument, else the
`QPU_MCP_URL` environment variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or an error from the
service, raises `RuntimeError` carrying the service's message.

The circuit is `bloq.as_composite_bloq().to_cirq_circuit().unfreeze()`: a plain `cirq.Circuit`, which is the form the
service reads. Tested with Qualtran 0.7.0. Older releases have a different `to_cirq_circuit` and do not work.

## Test

```bash
python -m unittest discover -s tests
```

The tests need `qualtran` 0.7 or newer (Python 3.10 or newer) and run against a local stub, so they call nothing
outside this machine. `QPU_LIVE=1` adds one call to the live service.

## Licence

This adapter is licensed under Apache-2.0 ([LICENSE](../LICENSE)). The qpu service, its source and everything it
returns are licensed CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](../NOTICE)).
