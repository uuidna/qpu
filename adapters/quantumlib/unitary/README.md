# unitary adapter for the qpu service

Passes the `cirq.Circuit` a `unitary.alpha.QuantumWorld` holds to the qpu service's `circuit` tool, exactly as
`cirq.to_json` writes it, and returns the service's answer unchanged. It holds no logic of its own: Cirq serialises,
the service computes.

## Use

```python
from unitary_qpu import run

# `world` is the unitary.alpha.QuantumWorld your game has built.
answer = run(world, repetitions=100)
```

Keyword arguments are forwarded as the tool's own parameters. The endpoint is the `endpoint=` argument, else the
`QPU_MCP_URL` environment variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or an error from the
service, raises `RuntimeError` carrying the service's message.

The adapter reads `world.circuit`, which must be a `cirq.Circuit`, and asks the world for nothing else.

Not yet verified: the adapter against the unitary library itself. The tests stand an object with a `circuit` attribute
where a `QuantumWorld` stands.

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
