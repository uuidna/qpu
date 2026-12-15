# tesseract-decoder adapter for the qpu service

Passes a decoder's Stim circuit to the qpu service's `circuit` tool, as the text `stim::Circuit::str()` writes, and
returns the service's answer unchanged. It holds no logic of its own: Stim writes, the service computes.

## Use

```cpp
#include <iostream>
#include "qpu_adapter.hpp"
#include "stim.h"

stim::Circuit circuit("H 0\nCNOT 0 1\nM 0 1");
qpu_adapter::Reply reply = qpu_adapter::run(circuit, R"({"repetitions":100})");
std::cout << reply.body << "\n";
```

`run` takes a `stim::Circuit`, or anything whose `str()` writes Stim circuit text; `run_text` takes the text itself.
The second argument is a JSON object holding the tool's own parameters, sent as given. `reply.body` is the service's
JSON-RPC envelope, unchanged, and `reply.http_status` its status. The endpoint is the third argument, else the
`QPU_MCP_URL` environment variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or a status outside 2xx,
throws `std::runtime_error`.

The service's `circuit` tool refuses Stim noise and detector instructions today, for example `X_ERROR` and `DETECTOR`:
it answers `invalid_params`. A decoder's circuits carry both, and the adapter removes nothing, so a real
tesseract-decoder circuit is refused until the service reads them.

## Build and test

Needs a C++17 compiler and libcurl. Put `include/` on the include path and compile `src/qpu_transport.cpp` with your
program, or use the `CMakeLists.txt`.

```bash
make test
```

The tests compile a small driver with `c++` and run it against a local stub, so they call nothing outside this
machine. `QPU_LIVE=1` adds one call to the live service.

Not yet verified: the `run` template against Stim's own headers (the test driver stands a struct with `str()` where a
`stim::Circuit` stands), and the `CMakeLists.txt` build.

## Licence

This adapter is licensed under Apache-2.0 ([LICENSE](../LICENSE)). The qpu service, its source and everything it
returns are licensed CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](../NOTICE)).
