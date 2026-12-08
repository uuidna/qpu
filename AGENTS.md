# AI Agent

Skills: `.agents/skills/`, written by `textbook { scripts: { skills: true } }` over MCP tools/call.

## Work through GitHub issues

GitHub is the memory and Cloudflare the manifestation. Every agent and team takes work from the issues of uuidna/qpu, so all work is shared:

- Each lead still owed is an issue labelled `lead`, opened, rewritten, reopened and closed by the `github` workflow (`runGithub` in `src/quantum/uuid/programs/7/b/0/4/c/3/6/8`). Read the issue before starting, and name it in every commit and pull request (`Closes #N` or `Part of #N`).
- Anything found outside the issue in hand is recorded as a lead, never kept in a session: the workflow opens its issue for whoever takes it.
- An agent runs no gh write itself. A tag, release, issue, label, comment, security alert or workflow run is a lead with `run: { tool: 'gh', arguments: { args, unless } }`; the workflow runs it once the lead has landed on main. Merges stay with land, secrets and deleting the repository are refused by code (`ghOperations`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
