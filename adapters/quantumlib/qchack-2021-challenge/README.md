# qchack-2021-challenge adapter for the qpu service

Passes the `cirq.Circuit` of a challenge solution to the qpu service's `circuit` tool, exactly as `cirq.to_json`
writes it, and returns the service's answer unchanged. It holds no logic of its own: Cirq serialises, the service
computes.

## Use

```python
import cirq
from qchack_2021_challenge_qpu import run

q0, q1 = cirq.LineQubit.range(2)
answer = run(cirq.Circuit(cirq.H(q0), cirq.T(q0), cirq.CNOT(q0, q1)))
```

Keyword arguments are forwarded as the tool's own parameters. The endpoint is the `endpoint=` argument, else the
`QPU_MCP_URL` environment variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or an error from the
service, raises `RuntimeError` carrying the service's message.

The service reads a fixed set of gates today. Its own refusal names them: X, Y, Z, H, S, T, CZ, CNOT, SWAP, TOFFOLI
and PhasedXZ. A circuit with any other gate is sent untouched and comes back as `invalid_params`.

## Test

```bash
python -m unittest discover -s tests
```

The tests need `cirq-core` and run against a local stub, so they call nothing outside this machine. `QPU_LIVE=1` adds
one call to the live service.

## Licence

This adapter is licensed under Apache-2.0 ([LICENSE](../LICENSE)). The qpu service, its source and everything it
returns are licensed CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](../NOTICE)).
