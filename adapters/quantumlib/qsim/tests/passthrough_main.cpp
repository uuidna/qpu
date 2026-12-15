// SPDX-License-Identifier: Apache-2.0
// The test's driver: the circuit on stdin goes through the adapter to argv[1], and the reply's body is printed.
#include <exception>
#include <iostream>
#include <string>

#include "qpu_adapter.hpp"

int main(int argc, char** argv) {
  const std::string endpoint = argc > 1 ? argv[1] : "";
  const std::string params = argc > 2 ? argv[2] : "{}";
  try {
    std::cout << qpu_adapter::run(std::cin, params, endpoint).body;
    return 0;
  } catch (const std::exception& error) {
    std::cerr << error.what() << "\n";
    return 1;
  }
}
