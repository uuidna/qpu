// SPDX-License-Identifier: Apache-2.0
// qsim to the qpu service: a circuit goes out exactly as qsim reads it (the text CircuitQsimParser takes).
#pragma once

#include <istream>
#include <sstream>
#include <string>

#include "qpu_transport.hpp"

namespace qpu_adapter {

// Sends qsim circuit text to the service's `circuit` tool and returns its answer unchanged.
// `params_json` holds the tool's own parameters, for example {"repetitions":100}.
inline Reply run_text(const std::string& qsim_text, const std::string& params_json = "{}",
                      const std::string& endpoint = "") {
  return call("circuit", with_member(params_json, "qsim", json_string(qsim_text)), endpoint);
}

// Sends the whole of a stream holding a qsim circuit, the same stream CircuitQsimParser::FromStream reads.
inline Reply run(std::istream& circuit, const std::string& params_json = "{}", const std::string& endpoint = "") {
  std::ostringstream text;
  text << circuit.rdbuf();
  return run_text(text.str(), params_json, endpoint);
}

}  // namespace qpu_adapter
