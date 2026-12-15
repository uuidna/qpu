// SPDX-License-Identifier: Apache-2.0
// tesseract-decoder to the qpu service: the Stim circuit a decoder is built from goes out exactly as Stim
// writes it (stim::Circuit::str()). The service refuses noise channels and detectors today.
#pragma once

#include <string>

#include "qpu_transport.hpp"

namespace qpu_adapter {

// Sends Stim circuit text to the service's `circuit` tool and returns its answer unchanged.
// `params_json` holds the tool's own parameters, for example {"repetitions":100}.
inline Reply run_text(const std::string& stim_text, const std::string& params_json = "{}",
                      const std::string& endpoint = "") {
  return call("circuit", with_member(params_json, "stim", json_string(stim_text)), endpoint);
}

// Sends a stim::Circuit, or anything whose str() writes Stim circuit text.
template <class Circuit>
Reply run(const Circuit& circuit, const std::string& params_json = "{}", const std::string& endpoint = "") {
  return run_text(circuit.str(), params_json, endpoint);
}

}  // namespace qpu_adapter
