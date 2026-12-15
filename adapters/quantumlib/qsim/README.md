# qsim adapter for the qpu service

Passes a qsim circuit to the qpu service's `circuit` tool, as the text qsim itself reads, and returns the service's
answer unchanged. It holds no logic of its own: the text is sent as it stands, the service computes.

## Use

```cpp
#include <iostream>
#include <sstream>
#include "qpu_adapter.hpp"

std::istringstream circuit("2\n0 h 0\n1 cnot 0 1\n");
qpu_adapter::Reply reply = qpu_adapter::run(circuit);
std::cout << reply.body << "\n";
```

`run` takes the stream `CircuitQsimParser::FromStream` reads; `run_text` takes the text itself. The second argument is
a JSON object holding the tool's own parameters, sent as given. `reply.body` is the service's JSON-RPC envelope,
unchanged, and `reply.http_status` its status. The endpoint is the third argument, else the `QPU_MCP_URL` environment
variable, else `https://qpu.uuidna.com/api/mcp`. A failed request, or a status outside 2xx, throws
`std::runtime_error`.

## Build and test

Needs a C++17 compiler and libcurl. Put `include/` on the include path and compile `src/qpu_transport.cpp` with your
program, or use the `CMakeLists.txt`.

```bash
make test
```

The tests compile a small driver with `c++` and run it against a local stub, so they call nothing outside this
machine. `QPU_LIVE=1` adds one call to the live service.

Not yet verified: the `CMakeLists.txt` build, and the larger circuits in qsim's own `circuits/` folder, whose gates
the service may not read.

## Licence

This adapter is licensed under Apache-2.0 ([LICENSE](../LICENSE)). The qpu service, its source and everything it
returns are licensed CC-BY-NC-ND-4.0; calling the service means accepting that licence ([NOTICE](../NOTICE)).
