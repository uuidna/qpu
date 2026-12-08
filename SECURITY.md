# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| `1.1.x` | Yes (`@uuidna/qpu` `1.1.1` and `https://qpu.uuidna.com/api/mcp`) |
| `< 1.1.0` | No |

## Reporting a Vulnerability

Please report security vulnerabilities privately through GitHub Security Advisories rather than opening a public issue:

- <https://github.com/uuidna/qpu/security/advisories/new>

Include the affected component or endpoint, steps or input to reproduce the issue, and any proof or impact details.

## What to Expect

- **Acknowledgement:** Receipt is acknowledged after review of the private advisory report.
- **Verification & Triage:** Reports are evaluated against the Lean kernel gates (`lean/Gate.lean`), cryptographic receipt and ML-DSA-65 verification paths, RBAC ability checks (`src/quantum/uuid/programs/rbac/index.ts`), and Cloudflare Worker bindings.
- **Disclosure:** Fixes are validated through the repository workflow gates (`pre-commit`, `pre-push`, and `deploy`) before coordinated public disclosure.
