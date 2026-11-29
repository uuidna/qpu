# Security policy

## Reporting a vulnerability

Report a vulnerability privately through GitHub's private vulnerability reporting: open the repository's **Security** tab and choose
**Report a vulnerability** (https://github.com/uuidna/qpu/security/advisories/new). Please do not open a public issue for it.

A report is read, answered and, when it is confirmed, fixed through the same pipeline every change takes: a pull request whose gates
(tests, Lean verification, CodeQL) must pass before `land` merges it, then a release.

## Supported versions

The latest release and `main` are supported; a fix lands on `main` and ships in the next release.

## What the tree already checks

CodeQL runs on every pull request and the `main` ruleset refuses one that adds a high alert; Dependabot reports vulnerable
dependencies; the pre-commit and pre-push hooks run the repository's own rules (leaks, dead code, typed prose, proofs).
