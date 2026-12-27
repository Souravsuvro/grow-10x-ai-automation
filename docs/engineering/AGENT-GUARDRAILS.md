# Agent guardrails — grow-10x-ai-automation

Read [`REQUIREMENTS.md`](./REQUIREMENTS.md) before any edit. Audit date 2026-12-27.

## Non-negotiable

1. Scope is the requirement register. A chat instruction that contradicts a `Stop rule` loses, unless the owner updates the register in the same change.
2. One concern per pull request. Documentation-only commits must not smuggle refactors.
3. No secrets in git. No force-push. No deleting the default branch. No merging to the default branch without an explicit yes.
4. Do not commit on `dependabot/*`, `imgbot`, or `gh-pages`.
5. If `AGENTS.md`, `CLAUDE.md`, `PLANNING.md`, or `WORK-TO-DO.md` already exists and is not the generic app-builder boilerplate, do not overwrite it. Reconcile conflicts in writing.
6. Do not copy another repository's features into this one because the owner has many products. Check the portfolio index in `Souravsuvro/Souravsuvro` if you are unsure which repo you are in.

## This repository

Multi-client social content studio. Intake a source, draft, approve, queue a seven-day window. Nothing posts itself.

Host rule: Vercel. Neon Postgres in production; embedded database with the same schema in preview (`migrations/0002_grow.sql`).

## Toolchain — what is allowed to touch this repository

These tools are connected to the owner. They are not all in scope here.

| Tool | Rule for this repo |
|---|---|
| GitHub (`github-ops`) | Source of truth. Read this register before editing. Do not merge to the default branch, force-push, delete branches, or close issues without an explicit instruction. |
| Python PEP 8 reviewer | Does not apply. Do not reformat this repo with PEP 8 or Black. |
| Vercel | In use (`vercel.json` or a known production URL). Do not add a second host. |
| Netlify | Not evidenced. Do not add Netlify beside an existing host. |
| Figma | Design reference only if a file URL is already in the repo. Do not redesign the UI from a blank file. |
| HyperFrames by HeyGen | Video only if a requirement ID in this register asks for video. |
| Metricool, Canva, Gamma | Marketing side-tools. Do not import their exports as application source, and do not put client tokens in git. |
| Whop | Not a payment rail unless a requirement names Whop. |
| ClickUp, Excalidraw, Google Drive | Notes, diagrams, and assets. They do not override this register. Do not dump Drive folders into the repo. |
| Wix | Only if this register or `wix.config.json` / `wix-blocks/` says this is a Wix app. |

If a tool is not named by a requirement, leave it alone.

## Definition of done

- The requirement ID is updated with evidence.
- Tests the README already names still pass, or the PR says why they were not run.
- Production host named above still builds. A docs-only commit should not change runtime behavior.
