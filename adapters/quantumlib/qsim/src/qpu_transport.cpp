// SPDX-License-Identifier: Apache-2.0
#include "qpu_transport.hpp"

#include <curl/curl.h>

#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <stdexcept>

namespace qpu_adapter {
namespace {

size_t append(void* contents, size_t size, size_t count, void* into) {
  static_cast<std::string*>(into)->append(static_cast<const char*>(contents), size * count);
  return size * count;
}

// Whether the JSON object `json` has `key` among its own members, not inside a nested value or a string.
bool has_member(const std::string& json, const std::string& key) {
  int depth = 0;
  for (std::size_t i = 0; i < json.size(); ++i) {
    const char c = json[i];
    if (c == '"') {
      const std::size_t start = i + 1;
      for (++i; i < json.size() && json[i] != '"'; ++i) {
        if (json[i] == '\\') ++i;
      }
      if (depth != 1 || json.compare(start, i - start, key) != 0) continue;
      std::size_t next = i + 1;
      while (next < json.size() && (json[next] == ' ' || json[next] == '\t')) ++next;
      if (next < json.size() && json[next] == ':') return true;
    } else if (c == '{' || c == '[') {
      ++depth;
    } else if (c == '}' || c == ']') {
      --depth;
    }
  }
  return false;
}

// The JSON-RPC answer in a reply body: the body itself when it is plain JSON, else the first event of the stream that
// carries a result or an error. A stream may send other messages first, and they are not the answer.
std::string unframed(const std::string& body) {
  std::istringstream lines(body);
  std::string line;
  bool framed = false;
  while (std::getline(lines, line)) {
    if (!line.empty() && line.back() == '\r') line.pop_back();
    if (line.rfind("data:", 0) != 0) continue;
    framed = true;
    const std::string event = line.substr(line.size() > 5 && line[5] == ' ' ? 6 : 5);
    if (has_member(event, "result") || has_member(event, "error")) return event;
  }
  if (framed) throw std::runtime_error("the service answered neither a result nor an error");
  return body;
}

std::string target_of(const std::string& endpoint) {
  if (!endpoint.empty()) return endpoint;
  const char* from_env = std::getenv("QPU_MCP_URL");
  return (from_env != nullptr && *from_env != '\0') ? std::string(from_env) : std::string(kDefaultEndpoint);
}

}  // namespace

std::string json_string(const std::string& text) {
  std::string out = "\"";
  out.reserve(text.size() + 2);
  for (const char raw : text) {
    const auto c = static_cast<unsigned char>(raw);
    if (c == '"') {
      out += "\\\"";
    } else if (c == '\\') {
      out += "\\\\";
    } else if (c == '\n') {
      out += "\\n";
    } else if (c == '\r') {
      out += "\\r";
    } else if (c == '\t') {
      out += "\\t";
    } else if (c < 0x20) {
      char escaped[7];
      std::snprintf(escaped, sizeof escaped, "\\u%04x", static_cast<unsigned>(c));
      out += escaped;
    } else {
      out += raw;
    }
  }
  return out + "\"";
}

std::string with_member(const std::string& params_json, const std::string& name, const std::string& value_json) {
  const auto open = params_json.find('{');
  const auto close = params_json.rfind('}');
  if (open == std::string::npos || close == std::string::npos || close < open) {
    throw std::invalid_argument("params_json must be a JSON object");
  }
  const std::string inner = params_json.substr(open + 1, close - open - 1);
  const bool empty = inner.find_first_not_of(" \t\r\n") == std::string::npos;
  return "{" + (empty ? std::string() : inner + ",") + json_string(name) + ":" + value_json + "}";
}

Reply call(const std::string& tool, const std::string& arguments_json, const std::string& endpoint) {
  const std::string target = target_of(endpoint);
  const std::string payload = "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":" +
                              json_string(tool) + ",\"arguments\":" + arguments_json + "}}";

  CURL* curl = curl_easy_init();
  if (curl == nullptr) throw std::runtime_error("libcurl did not start");
  struct curl_slist* headers = nullptr;
  headers = curl_slist_append(headers, "Content-Type: application/json");
  headers = curl_slist_append(headers, "Accept: application/json, text/event-stream");
  headers = curl_slist_append(headers, "User-Agent: quantumlib-qpu-adapter");

  std::string body;
  curl_easy_setopt(curl, CURLOPT_URL, target.c_str());
  curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headers);
  curl_easy_setopt(curl, CURLOPT_POSTFIELDS, payload.c_str());
  curl_easy_setopt(curl, CURLOPT_POSTFIELDSIZE, static_cast<long>(payload.size()));
  curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, append);
  curl_easy_setopt(curl, CURLOPT_WRITEDATA, &body);
  curl_easy_setopt(curl, CURLOPT_TIMEOUT, 30L);

  const CURLcode done = curl_easy_perform(curl);
  long status = 0;
  curl_easy_getinfo(curl, CURLINFO_RESPONSE_CODE, &status);
  curl_slist_free_all(headers);
  curl_easy_cleanup(curl);

  if (done != CURLE_OK) throw std::runtime_error(std::string("request failed: ") + curl_easy_strerror(done));
  if (status < 200 || status >= 300) throw std::runtime_error("HTTP " + std::to_string(status) + ": " + body);
  return Reply{status, unframed(body)};
}

}  // namespace qpu_adapter
