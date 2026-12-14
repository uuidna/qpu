# MCP

One connector: `qpuMcpPlugin` at `https://qpu.uuidna.com/api/mcp`.

Any client mounts:

```json
{
  "mcpServers": {
    "qpu": {
      "url": "https://qpu.uuidna.com/api/mcp"
    }
  }
}
```

## tools/list (47)

The kernel serves these 47 everywhere. The deployed Worker serves 3 more where it binds its rooms and its Lean prover:
`send`, `receive` and `lean`, so `tools/list` there answers 50. `metrics` states all three numbers (`tools`,
`toolsBound`, `toolsServed`).

| Tool | Toolbox |
|---|---|
| `clay` | tree |
| `match` | tree |
| `verify` | tree |
| `processor` | google |
| `circuit` | google |
| `echo` | google |
| `echo_benchmark` | google |
| `roadmap` | google |
| `algorithm` | google |
| `software` | google |
| `statements` | google |
| `repositories` | google |
| `quantumlib` | google |
| `quantum-error-correction` | google |
| `chemistry-simulation` | google |
| `fault-tolerant-design` | google |
| `google` | google |
| `leads` | tree |
| `audit` | tree |
| `metrics` | tree |
| `textbook` | tree |
| `css` | tree |
| `dashboard` | tree |
| `clone` | tree |
| `apis` | tree |
| `discover` | flow |
| `wave` | flow |
| `readiness` | flow |
| `imagine` | flow |
| `e2e` | flow |
| `shard` | flow |
| `translate` | language |
| `prose` | language |
| `mongo` | raid |
| `stripe` | billing |
| `currency` | billing |
| `legal` | legal |
| `compete` | legal |
| `patents` | legal |
| `repository` | repository |
| `jsonld` | standards |
| `codes` | standards |
| `validate` | standards |
| `extend` | extension |
| `fold` | crypto |
| `seal` | crypto |
| `attest` | crypto |

## Agency & Standards REST API (Payload QFS Backend)

The Payload backend (`backend-payload-qfs` on QFS Binding-0 content-addressed RAID) is strictly separated over HTTP from the static VitePress/Studio frontend (`/studio` and `/agencies`). Every JSON response from `/api/*` carries CNSA 2.0 response attestation headers:

- `X-QPU-Layer: backend-payload-qfs`
- `X-QPU-Storage: qfs-binding0`
- `X-QPU-Suite: CNSA-2.0` (`ML-KEM-1024`, `ML-DSA-87`, `HSS/LMS`, `SHA-384`, `SHA-512`, `AES-256-GCM`)
- `X-QPU-SHA384`: SHA-384 hex digest of the exact serialized JSON body

| Surface | Endpoint | Purpose |
|---|---|---|
| Agencies Portal | `/agencies` | All standards, QFS, CNSA 2.0, CVD & stream tables |
| Payload Studio | `/studio` | Interactive catalog, configurable `backendOrigin` & qubit billing |
| QFS Binding-0 Store | `/api/globals/catalog?view=qfs` | Verified QFS collection storage & AES-256-GCM manifests |
| CNSA 2.0 Audit | `/api/globals/catalog?view=cnsa-audit` | 10 real cryptographic vulnerability probes as catalog variants |
| NIST CVD Mesh | `/api/globals/catalog?view=disclosure` | 18 official institutions (NIST, CISA, CERT/CC, ENISA, NCSC, BIPM) |
| Autonomous Streams | `/api/globals/catalog?view=streams` | 30 subscribed channels via `qpu+<handle>@uuidna.com` |
| Global Crosswalk | `/api/globals/catalog?view=global` | 15 cyber/AI frameworks, 6 CIPM MRA RMOs, 16 NMIs across 9 regions |
| NIST Architecture | `/api/globals/catalog?view=nist` | 16 public NIST registries, 4 audiences, 8 `uuidna/*` mirrors |
| Combined `/goal` | `/api/globals/catalog?view=goals` | 12-family unified Open Graph witness-cluster goal |
| Qubit Billing | `/api/globals/catalog?view=billing` | Metered usage by 122-qubit registers (`EUR` / `USD`) |
| Open Graph SVG | `/api/globals/catalog?view=og&format=svg` | Per-UUID 4D animated witness-cluster SVG |
| Free AI Offload | `/api/globals/mcp-tools?view=free-ai` | Zero-cost external AI routing (`paidTokens: 0`) |

## Autonomous Streams (`qpu+<handle>@uuidna.com`)

Cloudflare Email Routing delivers agency bulletins and advisories sent to `qpu+<handle>@uuidna.com` (with 256-bit `Mailbox` Durable Object capability isolation) into QFS Binding-0 (`POST /api/globals/catalog` `{ streams: { messages } }`), deduplicating by SHA-384 and automatically re-running CNSA 2.0 & NIST SP 800-61r3 disclosure checks on any critical advisory.

## Installed Plugin Suites (18)

QPU exposes all 18 installed Antigravity plugin suites and their skills uniformly through `GET/POST /api/globals/catalog?view=actions` (`mcp-plugin` actions + `suites`): `genomics`, `mass-spectrometry`, `chemistry`, `robotics`, `structural-biology`, `scientific-literature`, `cad`, `cloudflare`, `firebase`, `chrome-devtools`, `gemini-api`, `google-workspace`, `android`, `stripe`, `antigravity-sdk`, `science-overview`, `psg`, `qpu`.


