// SPDX-License-Identifier: Apache-2.0
// The test's driver: the circuit on stdin goes through the adapter to argv[1], and the reply's body is printed.
#include <exception>
#include <iostream>
#include <sstream>
#include <string>

#include "qpu_adapter.hpp"

namespace {

// Stands where a stim::Circuit stands: the adapter asks a circuit for nothing but str().
struct Text {
  std::string text;
  std::string str() const { return text; }
};

}  // namespace

int main(int argc, char** argv) {
  const std::string endpoint = argc > 1 ? argv[1] : "";
  const std::string params = argc > 2 ? argv[2] : "{}";
  std::ostringstream in;
  in << std::cin.rdbuf();
  try {
    std::cout << qpu_adapter::run(Text{in.str()}, params, endpoint).body;
    return 0;
  } catch (const std::exception& error) {
    std::cerr << error.what() << "\n";
    return 1;
  }
}
