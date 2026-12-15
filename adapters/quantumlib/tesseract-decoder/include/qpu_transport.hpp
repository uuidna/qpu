// SPDX-License-Identifier: Apache-2.0
// One MCP tools/call over HTTP: the arguments go out as given, the answer comes back as sent.
#pragma once

#include <string>

namespace qpu_adapter {

inline constexpr const char* kDefaultEndpoint = "https://qpu.uuidna.com/api/mcp";

// The service's answer: the HTTP status and the JSON-RPC envelope, any event-stream framing removed.
struct Reply {
  long http_status;
  std::string body;
};

// `text` as a JSON string literal, quotes included.
std::string json_string(const std::string& text);

// The members of `params_json` (a JSON object) followed by `"name": value_json`. The added member is
// written last, so it wins over a parameter of the same name. Throws std::invalid_argument when
// `params_json` is not an object.
std::string with_member(const std::string& params_json, const std::string& name, const std::string& value_json);

// Calls one tool with `arguments_json`, a JSON object. The endpoint is the argument when given, else the
// QPU_MCP_URL environment variable, else kDefaultEndpoint. Throws std::runtime_error when the request
// fails, the status is outside 2xx, or an event stream ends without a result or an error.
Reply call(const std::string& tool, const std::string& arguments_json, const std::string& endpoint = "");

}  // namespace qpu_adapter
