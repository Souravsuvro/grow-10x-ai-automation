# Requirements completion register — grow-10x-ai-automation

| Field | Value |
|---|---|
| Repository | [Souravsuvro/grow-10x-ai-automation](https://github.com/Souravsuvro/grow-10x-ai-automation) |
| Default branch | `main` |
| Visibility | public |
| Primary language | TypeScript |
| Last push seen | 2026-12-23 |
| Audit date | 2026-12-27 |
| Auditor | Requirements pass under the github-ops rules. Tree, README, and open PRs. Not a runtime test. |
| Source of truth | This file for scope. Existing non-boilerplate `AGENTS.md` / `CLAUDE.md` / `PLANNING.md` still win on contributor mechanics. |

## Purpose

Multi-client social content studio. Intake a source, draft, approve, queue a seven-day window. Nothing posts itself.

- **Live:** https://grow-10x-ai-automation.vercel.app
- **Host:** Vercel. Neon Postgres in production; embedded database with the same schema in preview (`migrations/0002_grow.sql`).
- **Stack evidence:** TypeScript, Vite-family app (src, server, migrations, vercel.json).
- **GitHub description:** Local-first AI content automation app with n8n, Postiz, Grok

## How a human or an agent must use this file

1. Do not start work that has no requirement ID below.
2. If the task is missing, add a requirement with status `NOT_STARTED` in the same PR, before the code.
3. Do not move a requirement to `DONE` without evidence (path, test command, or URL).
4. Status values: `DONE`, `PARTIAL`, `NOT_STARTED`, `FROZEN`, `OUT_OF_SCOPE`, `OPEN`, `UNVERIFIED`.
5. `OPEN` means an existing branch or pull request already tracks it. Do not start a second solution.
6. Do not merge to the default branch unless the owner explicitly says to merge.
7. Bot branches are not product branches: `dependabot/*`, `imgbot`, `gh-pages`. Never commit product work onto them.

## Branches at audit time

Human or long-lived branches (this register is committed here):

- `fix/pglite-serverless-path`
- `main` **(default)**
- `security/grow-10x-tenant-isolation-2026-11-17`

Bot or publish branches (left untouched on purpose):

- `dependabot/npm_and_yarn/npm_and_yarn-11c2e24550`
- `dependabot/npm_and_yarn/npm_and_yarn-ce8bb62030`

## Register

### REQ-G10-001 — Human approval before any queue

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** Drafts shall not publish themselves. A person approves, then a seven-day queue can be formed. The app shall not sign into social networks, import contacts, or send email on the user's behalf.
- **Rationale:** README is explicit: 'Nothing posts itself.' This is the safety boundary.
- **Acceptance:**
  - [x] README states drafts are approved before queueing
  - [x] README states chat does not sign in, import contacts, or publish
- **Evidence:** README.md paragraphs 1–4.
- **Stop rule:** Do not integrate Buffer, Metricool, Meta, or Postiz publish calls from this repo. Those are separate products.

### REQ-G10-002 — Grok is on-demand only

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** Grok 4.5 shall be called only when the operator presses Draft with Grok (or the explicit Grok lane). If the model is unavailable, the studio shall save a labeled structured draft and may copy a prompt for ChatGPT, Gemini, Perplexity, or DeepSeek. Those products are not called from this app.
- **Rationale:** Silent model calls burn quota and hide failure.
- **Acceptance:**
  - [x] README documents the button and the fallback prompt copy
- **Evidence:** README.md.
- **Stop rule:** Do not add background generation, cron drafting, or direct calls to non-Grok APIs.

### REQ-G10-003 — Schema parity

- **Status:** `PARTIAL`
- **Priority:** P0
- **Statement:** Preview and production shall share one schema. Production uses Neon. Preview uses the embedded database loaded from `migrations/0002_grow.sql`.
- **Rationale:** Two schemas are how agents ship features that pass preview and die in production.
- **Acceptance:**
  - [x] `migrations/` and README name `0002_grow.sql`
  - [ ] Migration head not re-applied in this audit
- **Evidence:** README; `migrations/` in the tree.
- **Stop rule:** Do not add a second ORM or a scratch schema. Edit the numbered migration set.

### REQ-G10-004 — Open security branch is not abandoned

- **Status:** `OPEN`
- **Priority:** P0
- **Statement:** Branch `security/grow-10x-tenant-isolation-2026-11-17` shall be reviewed before any new multi-client feature. Tenant isolation is a constraint, not a nice-to-have.
- **Rationale:** The branch exists because client data must not leak across studios.
- **Acceptance:**
  - [x] Branch exists
  - [ ] Diff not merged and not re-reviewed in this audit
- **Evidence:** Git branch list.
- **Stop rule:** Do not add client switching that ignores tenant keys. Do not delete the security branch.

### REQ-G10-005 — Scope of the Bench and Chat tabs

- **Status:** `DONE`
- **Priority:** P1
- **Statement:** Bench shall stay a prompt pack plus one Grok lane (research, ads, posts, replies, one still, one 6-second clip). Chat shall stay inside websites, ads, Meta posts, research, design briefs, and one email the operator sends.
- **Rationale:** The README bounds both tabs.
- **Acceptance:**
  - [x] README lists those outputs
- **Evidence:** README.md.
- **Stop rule:** Do not add a video editor, a CRM, or an ad-account buyer.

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

## Verification note

This audit did not install dependencies, run test suites, or click through production. `DONE` means the repository already documents or contains the artifact. `PARTIAL` means the contract is written and the behavior was not re-executed. Re-check before telling a client the feature is finished.
