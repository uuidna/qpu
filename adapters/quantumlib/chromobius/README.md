# chromobius adapter for the qpu service

Passes a `stim.Circuit` to the qpu service's `circuit` tool, exactly as Stim prints it, and returns the service's
answer unchanged. It holds no logic of its own: Stim prints, the service computes.

## Use

```python
import stim
from chromobius_qpu import run

answer = run(stim.Circuit("H 0\nCNOT 0 1\nM 0 1"), repetitions=100)
```

Keyword arguments are forwarded as the tool's own parameters. The endpoint is the `endpoint=` argument, else the
`QPU_MCP_URL` environment variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or an error from the
service, raises `RuntimeError` carrying the service's message.

The service's `circuit` tool refuses Stim noise and detector instructions today, for example `X_ERROR` and `DETECTOR`:
it answers `invalid_params`. A decoder's circuits carry both, and the adapter removes nothing, so a real chromobius
circuit is refused until the service reads them. The adapter imports `stim`, the library that owns the circuit type,
and not `chromobius`.

## Test

```bash
python -m unittest discover -s tests
```

The tests need `stim` and run against a local stub, so they call nothing outside this machine. `QPU_LIVE=1` adds one
call to the live service.

## Licence

This adapter is licensed under Apache-2.0 ([LICENSE](../LICENSE)). The qpu service, its source and everything it
returns are licensed CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](../NOTICE)).
