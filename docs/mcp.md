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
| Payload Admin | `/admin` | Interactive Payload CMS Admin UI on QFS Binding-0 |
| Payload Studio | `/studio` | Interactive catalog, configurable `backendOrigin` & qubit billing |
| Payload Docs Portal | `/payload` | All 5 parts · 32 topics · 190 `payloadcms.com/docs` leads |
| Payload GraphQL | `/api/graphql` | Full GraphQL SDL introspection & query execution over collections/globals |
| Payload Runtime | `/api/globals/catalog?view=payload-runtime` | Live 24 field types, hooks, Lexical converters, query presets, plugins |
| QFS Binding-0 Store | `/api/globals/catalog?view=qfs` | Verified QFS collection storage & AES-256-GCM manifests |
| CNSA 2.0 Audit | `/api/globals/catalog?view=cnsa-audit` | 10 real cryptographic vulnerability probes as catalog variants |
| CNSA 2.0 Self-Audit | `/api/globals/catalog?view=cnsa-self-audit` | 16 live FIPS 203/204/205, AES-GCM, SHA-384/512 probes preserving 6 spec/quantum vulnerabilities & `action-required` disclosure across 18 agencies (`minSlaHours: 12` AU-SOCI) |
| CNSA 3.0 Coin Draft | `/api/globals/catalog?view=cnsa3-draft` | 8 live 122-qubit RFC 9562 coin patches closing all 6 preserved CNSA 2.0 hazards (256-bit Grover floor, 0 stateful counters) |
| Mathlib Library Gaps | `/api/globals/catalog?view=library-gaps` | Kernel-proved Lean Mathlib gap index (0 uncovered gaps, 0 false hypothesis gaps) |
| Catalog Fill Gaps | `/api/globals/clay-1000bit?view=fill-gaps` | Clay 1000-bit + 8-octant double torus + total div-zero gap closure (0 unaccounted gaps) |
| 1000-Bit CMI & GQAI | `/api/globals/clay-1000bit?view=cmi-google` | Zero-storage 327,680-product / 5,243,696-variant double-torus proof |
| NIST CVD Mesh | `/api/globals/catalog?view=disclosure` | 18 official institutions (AU-SOCI 12h min SLA, `action-required` on 6 preserved CNSA 2.0 hazards) |
| Autonomous Streams | `/api/globals/catalog?view=streams` | 33 subscribed channels via `qpu+<handle>@uuidna.com` |
| Global Crosswalk | `/api/globals/catalog?view=global` | 15 cyber/AI frameworks, 6 CIPM MRA RMOs, 16 NMIs across 9 regions |
| NIST Architecture | `/api/globals/catalog?view=nist` | 16 public NIST registries, 4 audiences, 8 `uuidna/*` mirrors |
| Payload Docs Leads | `/api/globals/catalog?view=payload-docs` | 5 parts, 32 topics, 190 `payloadcms.com/docs` leads mapped to QPU |
| Combined `/goal` | `/api/globals/catalog?view=goals` | 24-family unified Open Graph witness-cluster goal |
| Qubit Billing | `/api/globals/catalog?view=billing` | Metered usage by 122-qubit registers (`EUR` / `USD`) |
| Open Graph SVG | `/api/globals/catalog?view=og&format=svg` | Per-UUID 6+1 Double-Torus animated witness-cluster SVG |
| Double-Torus Movie | `/api/globals/catalog?view=movie` | 6+1 Double-Torus Clay parity check and `/movie.js` canvas |
| Plugin Use Cases | `/api/globals/catalog?view=plugin-cases` | All 20 installed plugin use cases at full qubit utilisation |
| Free AI Offload | `/api/globals/mcp-tools?view=free-ai` | Zero-cost external AI routing (`paidTokens: 0`) |

## Autonomous Streams (`qpu+<handle>@uuidna.com`)

Cloudflare Email Routing delivers agency bulletins and advisories sent to `qpu+<handle>@uuidna.com` (with 256-bit `Mailbox` Durable Object capability isolation) into QFS Binding-0 (`POST /api/globals/catalog` `{ streams: { messages } }`), deduplicating by SHA-384 and automatically re-running CNSA 2.0 & NIST SP 800-61r3 disclosure checks on any critical advisory.

## Installed Plugin Suites (20)

QPU exposes all 20 installed Antigravity plugin suites and their skills uniformly through `GET/POST /api/globals/catalog?view=actions` (`mcp-plugin` actions + `suites`) and `/api/globals/catalog?view=plugin-cases`: `genomics`, `mass-spectrometry`, `chemistry`, `robotics`, `structural-biology`, `scientific-literature`, `cad`, `cloudflare`, `firebase`, `chrome-devtools`, `gemini-api`, `google-workspace`, `android`, `stripe`, `figma`, `linear`, `antigravity-sdk`, `science-overview`, `psg`, `qpu`.

## CAD, ECAD, CAE & PLM Suites (10)

QPU also catalogues all 10 `cad` engineering tool suites (135 native MCAD/ECAD/CAE/PLM/BIM tools, returned in `cadSuites` from `GET/POST /api/globals/catalog?view=actions`): `gemcad-core`, `solidworks`, `allegro-altium-ecad`, `creo`, `siemens-nx`, `onshape`, `autodesk`, `catia`, `opensource-cad-ecad-cae`, `plm-cae-bim`.

## Building Without a DB Connection

Per [Payload's production build guide](https://payloadcms.com/docs/production/building-without-a-db-connection), Payload itself does not require an active database connection during build time. In QPU, VitePress has been completely replaced by a pure Payload QFS static builder (`scripts/site.ts --build` -> `docs/dist`, `payload-qfs-zero-db-static`, `dbConnectionRequiredAtBuild: false` on `/api/globals/catalog?view=qfs`); for Next.js SSG consumers of Payload collections, use `pnpm next build --experimental-build-mode compile` (with `generate-env` or `generate`) or `export const dynamic = 'force-dynamic'`.

## Payload Docs Leads (5 Parts · 32 Topics · 190 Pages)

Every page and topic from `https://payloadcms.com/docs/` (`PAYLOAD_DOCS` synced via `payload:gen` from `/docs/v3/llms.txt`) is implemented in `src/quantum/uuid/programs/sdk/payload/index.ts` and exposed through `GET/POST /api/globals/catalog?view=payload-docs`, `/api/globals/catalog?view=payload-runtime`, `GET/POST /api/graphql`, `/admin`, `/studio`, `/payload`, and the 13th `payload-docs-leads` family in `combineGoals()`.

## Lean Sync

<!-- lean-sync:start -->
| metric | value |
| --- | --- |
| theorems | 1924 |
| catalogue | 1924/1924 |
| cnsa2SelfAudit | 16/16 (6:vuln · 6:spec · 0:impl · 16:theorems) |
| cnsa2Disclosure | action-required (6:findings · 18/18:agencies · 12h) |
| cnsa3CoinDraft | 8/8 (6/6:patched · 256b · 122q · 6:theorems) |
| cnsa3Audit | 8/8 · 0:vuln · disclosure:clear |
| nistVectors | 50:pins · 12/12:hashes · 5:hmac · 8:crossMode |
| fips140_3 | 11/11 ISO 19790 areas · 16 CAST/KAT · 6 PCT · SP 800-90A/B DRBG & RCT/APT · SP 800-208 NV counter · labReady=true · cmvpValidated=false (Nist.fips140_3_security_areas_complete) |
| labTools | 12/12 lab disciplines · 20 Antigravity suites · 2189 products mapped · allProductsServeLabTools=true (Nist.lab_disciplines_complete) |
| libraryGaps | 560:mathlib · 41:open · 41/41:kernel · 0:uncovered · 492:own |
| standards | 6:groups · 86:clauses |
| streams | 33 |
<!-- lean-sync:end -->

