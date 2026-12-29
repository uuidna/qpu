// SPDX-License-Identifier: Apache-2.0
#include "qpu_transport.hpp"

#include <curl/curl.h>

#include <cstdio>
#include <cstdlib>
#include <memory>
#include <sstream>
#include <stdexcept>
#include <vector>

namespace qpu_adapter {
namespace {

struct CurlGlobal {
  CurlGlobal() { curl_global_init(CURL_GLOBAL_DEFAULT); }
  ~CurlGlobal() { curl_global_cleanup(); }
};

void ensure_curl_global() {
  static CurlGlobal instance;
  (void)instance;
}

struct SlistDeleter {
  void operator()(struct curl_slist* list) const noexcept { curl_slist_free_all(list); }
};
using SlistPtr = std::unique_ptr<struct curl_slist, SlistDeleter>;

struct EasyDeleter {
  void operator()(CURL* handle) const noexcept { curl_easy_cleanup(handle); }
};
using EasyPtr = std::unique_ptr<CURL, EasyDeleter>;

struct MultiDeleter {
  void operator()(CURLM* handle) const noexcept { curl_multi_cleanup(handle); }
};
using MultiPtr = std::unique_ptr<CURLM, MultiDeleter>;

CURL* thread_easy_handle() {
  ensure_curl_global();
  thread_local EasyPtr handle(curl_easy_init());
  if (!handle) throw std::runtime_error("libcurl did not start");
  return handle.get();
}

SlistPtr build_headers() {
  struct curl_slist* raw = nullptr;
  raw = curl_slist_append(raw, "Content-Type: application/json");
  raw = curl_slist_append(raw, "Accept: application/json, text/event-stream");
  raw = curl_slist_append(raw, "User-Agent: quantumlib-qpu-adapter");
  raw = curl_slist_append(raw, "Connection: keep-alive");
  if (raw == nullptr) throw std::runtime_error("failed to allocate HTTP headers");
  return SlistPtr(raw);
}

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
  std::string target;
  if (!endpoint.empty()) {
    target = endpoint;
  } else {
    const char* from_env = std::getenv("QPU_MCP_URL");
    target = (from_env != nullptr && *from_env != '\0') ? std::string(from_env) : std::string(kDefaultEndpoint);
  }
  if (target.rfind("https://", 0) != 0 && target.rfind("http://", 0) != 0) {
    throw std::invalid_argument("the endpoint must be an http(s) URL");
  }
  return target;
}

std::string make_payload(const std::string& tool, const std::string& arguments_json) {
  return "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":" +
         json_string(tool) + ",\"arguments\":" + arguments_json + "}}";
}

void configure_easy(CURL* curl,
                    const std::string& target,
                    const struct curl_slist* headers,
                    const std::string& payload,
                    std::string* body) {
  curl_easy_reset(curl);
  curl_easy_setopt(curl, CURLOPT_URL, target.c_str());
  curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headers);
  curl_easy_setopt(curl, CURLOPT_POSTFIELDS, payload.c_str());
  curl_easy_setopt(curl, CURLOPT_POSTFIELDSIZE, static_cast<long>(payload.size()));
  curl_easy_setopt(curl, CURLOPT_WRITEFUNCTION, append);
  curl_easy_setopt(curl, CURLOPT_WRITEDATA, body);
  curl_easy_setopt(curl, CURLOPT_TIMEOUT, 0L);
  curl_easy_setopt(curl, CURLOPT_TCP_KEEPALIVE, 1L);
  curl_easy_setopt(curl, CURLOPT_NOSIGNAL, 1L);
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
  const std::string payload = make_payload(tool, arguments_json);
  CURL* curl = thread_easy_handle();
  SlistPtr headers = build_headers();

  std::string body;
  configure_easy(curl, target, headers.get(), payload, &body);

  const CURLcode done = curl_easy_perform(curl);
  long status = 0;
  curl_easy_getinfo(curl, CURLINFO_RESPONSE_CODE, &status);

  if (done != CURLE_OK) throw std::runtime_error(std::string("request failed: ") + curl_easy_strerror(done));
  if (status < 200 || status >= 300) throw std::runtime_error("HTTP " + std::to_string(status) + ": " + body);
  return Reply{status, unframed(body)};
}

std::vector<Reply> call_batch(const std::vector<CallRequest>& calls, const std::string& endpoint) {
  if (calls.empty()) return {};
  if (calls.size() == 1) return {call(calls[0].tool, calls[0].arguments_json, endpoint)};

  ensure_curl_global();
  const std::string target = target_of(endpoint);
  SlistPtr headers = build_headers();
  MultiPtr multi(curl_multi_init());
  if (!multi) throw std::runtime_error("libcurl multi did not start");
  curl_multi_setopt(multi.get(), CURLMOPT_PIPELINING, CURLPIPE_MULTIPLEX);

  struct Slot {
    std::string payload;
    std::string body;
    EasyPtr easy;
    CURLcode result = CURLE_OK;
    long status = 0;
    bool completed = false;
  };

  std::vector<Slot> slots(calls.size());
  for (std::size_t i = 0; i < calls.size(); ++i) {
    slots[i].payload = make_payload(calls[i].tool, calls[i].arguments_json);
    slots[i].easy.reset(curl_easy_init());
    if (!slots[i].easy) throw std::runtime_error("libcurl did not start");
    configure_easy(slots[i].easy.get(), target, headers.get(), slots[i].payload, &slots[i].body);
    curl_easy_setopt(slots[i].easy.get(), CURLOPT_PRIVATE, &slots[i]);
  }

  // Ensure every easy handle is removed from multi before destruction even if an exception is thrown.
  struct MultiDetachGuard {
    CURLM* multi;
    std::vector<Slot>& slots;
    ~MultiDetachGuard() {
      for (auto& slot : slots) {
        if (slot.easy) curl_multi_remove_handle(multi, slot.easy.get());
      }
    }
  } detach{multi.get(), slots};

  for (auto& slot : slots) {
    const CURLMcode added = curl_multi_add_handle(multi.get(), slot.easy.get());
    if (added != CURLM_OK) {
      throw std::runtime_error(std::string("curl_multi_add_handle failed: ") + curl_multi_strerror(added));
    }
  }

  int still_running = 0;
  do {
    const CURLMcode mc = curl_multi_perform(multi.get(), &still_running);
    if (mc != CURLM_OK) {
      throw std::runtime_error(std::string("curl_multi_perform failed: ") + curl_multi_strerror(mc));
    }
    int msgs_left = 0;
    while (CURLMsg* msg = curl_multi_info_read(multi.get(), &msgs_left)) {
      if (msg->msg == CURLMSG_DONE) {
        Slot* slot = nullptr;
        curl_easy_getinfo(msg->easy_handle, CURLINFO_PRIVATE, &slot);
        if (slot != nullptr) {
          slot->result = msg->data.result;
          curl_easy_getinfo(msg->easy_handle, CURLINFO_RESPONSE_CODE, &slot->status);
          slot->completed = true;
        }
      }
    }
    if (still_running > 0) {
      const CURLMcode wc = curl_multi_wait(multi.get(), nullptr, 0, 1000, nullptr);
      if (wc != CURLM_OK) {
        throw std::runtime_error(std::string("curl_multi_wait failed: ") + curl_multi_strerror(wc));
      }
    }
  } while (still_running > 0);

  int msgs_left = 0;
  while (CURLMsg* msg = curl_multi_info_read(multi.get(), &msgs_left)) {
    if (msg->msg == CURLMSG_DONE) {
      Slot* slot = nullptr;
      curl_easy_getinfo(msg->easy_handle, CURLINFO_PRIVATE, &slot);
      if (slot != nullptr) {
        slot->result = msg->data.result;
        curl_easy_getinfo(msg->easy_handle, CURLINFO_RESPONSE_CODE, &slot->status);
        slot->completed = true;
      }
    }
  }

  std::vector<Reply> replies;
  replies.reserve(slots.size());
  for (std::size_t i = 0; i < slots.size(); ++i) {
    const Slot& slot = slots[i];
    if (!slot.completed) {
      throw std::runtime_error("request did not complete in batch");
    }
    if (slot.result != CURLE_OK) {
      throw std::runtime_error(std::string("request failed: ") + curl_easy_strerror(slot.result));
    }
    if (slot.status < 200 || slot.status >= 300) {
      throw std::runtime_error("HTTP " + std::to_string(slot.status) + ": " + slot.body);
    }
    replies.push_back(Reply{slot.status, unframed(slot.body)});
  }
  return replies;
}

Reply discover_capacity(const std::string& endpoint) {
  return call("metrics", "{}", endpoint);
}

}  // namespace qpu_adapter
