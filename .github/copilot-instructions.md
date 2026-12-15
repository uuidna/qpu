# Copilot Instructions for uuidna/qpu

Follow these rules across every GitHub Copilot coding-agent task and PR review in `uuidna/qpu`:

1. **Always Improve Self First & Learn Both Ways**:
   - Audit, patch, and verify `uuidna/qpu` itself first (`pnpm run typecheck`, `node --test`, zero open `pnpm audit` / GitHub Security alerts, zero QEC/shadcn/CNSA self-gaps) before opening or dispatching any upstream PR or external contribution.
   - Gate external notifications and upstream contributions on `selfFirst.externalAllowed === true` and `selfFirst.externalContributionAllowed === true`.
   - Enforce the 4-stage CNSA 2.0 order **scan -> follow -> self-patch -> patch-upstream** (`planCnsaContributionCycle`) across `uuidna/qpu`, `github`, `quantumlib`, and `leanprover` (`catalogUpstreamEcosystem`, 18 flagship repositories), and prove institutional grant eligibility (`catalogInstitutionalGrants`) via verified PQC security and efficiency gains.
   - Harvest concrete lessons from every target repo and PR review (`BIDIRECTIONAL_CONTRIBUTION_LESSONS`) back into `uuidna/qpu` first, then contribute QPU's proven theorems and improvements upstream so both repositories improve continuously.
2. **CNSA 2.0 across `gh` and `node` (`catalogCnsaGhNode`)**:
   - Prefer `TLSv1.3` with `TLS_AES_256_GCM_SHA384`, `ML-KEM-1024`, `ML-DSA-87`, `SLH-DSA`, `SHA-384`/`SHA-512`, and `AES-256-GCM` with explicit AAD.
   - Sign automated commits via GitHub GraphQL `createCommitOnBranch` and pin every third-party workflow `uses:` to a full 40-hex commit SHA.
   - Keep `pnpm audit` and GitHub Security alerts at zero open vulnerabilities using `repair()` / `pnpm.overrides` and targeted fixes immediately.
   - Follow all 10 GitHub REST API v`2022-11-28` guides (`catalogGitHubRestGuides`): send `Accept: application/vnd.github+json`, cache with `ETag`/`If-None-Match` (`304`), paginate via `Link` headers, honor `Retry-After`/`X-Poll-Interval`, space mutations `>= 1s`, seal secrets with `crypto_box_seal`, and use Checks/Git Database APIs atomically.
3. **Error Handling via QEC Fallbacks**:
   - Route Worker, MCP, and SDK failures through `qecExecute` / `qecFallbackReceipt` (`7` Steane syndromes, majority-of-three repetition retry, bounded `σ∘σ = id` swaps). Never leak raw `error.message` or `error.stack` in HTTP JSON responses.
4. **Strict shadcn Widgets**:
   - Every UI widget in `src/quantum/uuid/programs/3/2/b/b/2/3/c/c/index.ts` and `src/quantum/uuid/programs/c/d/6/5/1/d/5/8/index.ts` uses `SHADCN_PRIMITIVES` CSS design tokens with `0` unused primitives (`auditStrictShadcnWidgets().unused.length === 0`) and passes `checkAccessibility`.
5. **Doctrine & Hooks**:
   - Never add `Co-Authored-By` trailers or `--no-verify`.
   - Verify with `node --test` and `pnpm run typecheck` before committing.
6. **Realtime Commerce Issues & Collection Prose Gate**:
   - Enforce `COLLECTION_PROSE_VALIDATION_RULES` (`validateQpuProseField`, `fixCollectionProseDoc`, `createPayloadProseHooks`) across all 7 `SDK_COLLECTIONS` so ungrounded prose never enters Product Catalog records.
   - Track all 13 `COMMERCE_POLICIES` (`commerce.gov/about/policies`, VDP, OMB M-16-21 `code.json` 2.0.0), all 11 `COMMERCE_ISSUES` (`commerce.gov/issues`), and all 6 `COMMERCE_WORK_PATHWAYS` (`commerce.gov/work-with-us`), dispatching incoming Federal Register Commerce API, zero-key Grants.gov `DOC`/`DOC-NIST` `search2` API, and NIST News RSS announcements in real time via `planCommerceIssueCopilotDispatch` and `.github/workflows/commerce-issues-copilot.yml`.
