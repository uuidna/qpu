# Contributing to @uuidna/qpu

Thank you for contributing to QPU and supporting research on open computational and standards problems!

## Local Verification Gate

Before opening a pull request, please verify:

1. `node scripts/proseCheck.ts` exits `0` (`"holds": true`) — prose belongs in `lean/Qpu/General/Prose.lean`.
2. `pnpm run typecheck` passes cleanly on both `tsconfig.json` and `tsconfig.worker.json`.
3. `lake run check` exits `0`.
4. `node src/quantum/uuid/programs/0/d/b/3/5/7/8/9/index.ts next --offline --fast` exits `0`.
5. `lake run site` compiles the zero-DB Payload QFS build into `docs/dist/` with zero broken links or accessibility regressions.

## Pull Request Policy

- Keep commits concise and focused (imperative subject `<= 72` chars with explanatory body).
- Never bypass repository git hooks (`--no-verify`).
- Report suspected security issues privately following [SECURITY.md](../SECURITY.md).

## Support Open Problem Research

QPU's mathematical, cryptographic, and standards work is supported by community sponsorships: <https://revolut.me/ceccec>.
