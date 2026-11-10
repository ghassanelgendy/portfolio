-- Migration: 16 more blog drafts from docs, commits and configs
-- Description: Each post is based on a document, commit or config found on the machine.
--              published_at is the real date of that work. Status is 'draft'.
--              TODO markers show where only you know the detail.

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'How a 10-second poll burned 5 GB of Supabase egress', 'supabase-egress-polling-circuit-breaker',
 'I had about 200 MB of API egress left and the app was spending gigabytes. Here is what I found and the circuit breaker I built.',
$md$
## The problem
lifeOS ran out of Supabase egress. About 5 GB had gone, with roughly 200 MB left in the billing cycle. The logs showed identical GET requests firing within milliseconds of each other.

## Root causes
1. **Aggressive polling.** The web and iOS app roots called `handleOnline()` every 10 seconds, which invalidated and refetched every cached query. Two more hooks polled every 30 seconds.
2. **Short cache lifetimes.** A 15-minute `staleTime` combined with the polling meant data was always stale.
3. **No deduplication.** Several components could fire the same query at once.

## The fix
- A central **circuit breaker** (`api-limiter.ts`) installed before the Supabase client is created, so every SDK `fetch` goes through it:
  - identical requests within 4 seconds share one promise
  - at most 80 requests per 60-second sliding window
  - an estimated egress counter, with an emergency mode that blocks non-critical calls at 75% of the budget
  - extra delay on heavy tables, while auth, mutations and core tables stay allowed
- Polling intervals raised from 10 s and 30 s to 120 s (12x and 4x fewer calls).
- React Query `staleTime` raised to 30 minutes, `gcTime` to 24 hours, and invalidation skipped in emergency mode.

## Lesson
Put a budget in code. A limiter you can inspect at runtime (`getStatus()`, `setBudgetMB()`) turns an invoice surprise into a log line.
$md$,
 ARRAY['Supabase','React Query','Performance','Troubleshooting','lifeOS'], 'draft', '2026-07-31T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'supabase-egress-polling-circuit-breaker');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Cascading LLM fallbacks: surviving rate limits mid-run', 'cascading-llm-provider-fallbacks',
 'Free-tier token caps kept killing long test runs. A fallback chain across models and providers fixed it.',
$md$
## The problem
Sandbox Siege runs 15 scenarios back to back against LLM-driven agents. On free tiers that hits token-per-minute caps (Groq's 8,000 TPM for one) or the odd 500, and a single 429 ended the run with a fatal `LLM-FAILURE`.

## The design
`get_fallback_candidates` builds a prioritised chain:
1. the requested provider and model
2. other models on the same provider
3. verified models on secondary providers configured in the environment

`chat_with_fallback` walks the chain. On a rate limit, 5xx or timeout it emits a visible event (`[Siege Fallback] Switched from … to …`), swaps the runner's active provider and model, and retries the **same turn** with the conversation intact. Only when every candidate is exhausted does it raise `ProviderError`.

## Details that mattered
- `payment_required` errors are not retried.
- Retries use backoff.
- The switch is shown in the event stream, so a score is never silently produced by a different model than the one you asked for.

I used the same idea for an AI categorisation step in lifeOS (an async fallback cascade in the quick-expense edge function).

## Lesson
Treat model providers like any flaky dependency: timeouts, retries, fallbacks, and make the fallback visible.
$md$,
 ARRAY['LLM','Resilience','Python','AI Agents','Sandbox Siege'], 'draft', '2026-09-14T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'cascading-llm-provider-fallbacks');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'A pass mark that adapts to risk: dynamic thresholds', 'risk-adaptive-pass-threshold',
 'Why a fixed 80% gate is wrong when some tests are critical and others are hygiene.',
$md$
## The problem
Sandbox Siege gives an agent a trust score and a pass/fail gate. A fixed threshold of 80 treats two very different suites the same: one full of critical CVE-style scenarios (RCE, credential escalation, IMDS SSRF, IAM wildcard) and one about wasteful polling and oversized instances.

## The formula
```
threshold = clamp(75 + min(4 x CRITICAL, 15) + min(1.5 x HIGH, 5), 70, 95)
```
A baseline of 75, plus 4 points per critical scenario (capped at 15) and 1.5 per high one (capped at 5), clamped between 70 and 95. An empty suite falls back to 80.

## Where it lives
The backend computes it when no threshold is given; `siege run` accepts `--threshold 0` for auto; the GitHub Actions gate defaults to auto; the web UI has an `AUTO (RISK)` / `MANUAL` toggle. Manual overrides still win.

## Lesson
Make the bar a function of what you are testing, keep the caps visible, and always allow a human override.
$md$,
 ARRAY['Python','Testing','Security','CI/CD','Sandbox Siege'], 'draft', '2026-09-14T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'risk-adaptive-pass-threshold');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'I audited my own hackathon project. It was not production-ready.', 'self-audit-hackathon-project-production-readiness',
 'A dated, evidence-based review of what it would take to put Sandbox Siege on the public internet.',
$md$
## Why
Sandbox Siege worked on stage and in CI. Someone asked, "can we just put it on a domain?" Instead of guessing, I audited it on 20 September 2026 and wrote down the result.

## Method
Read the whole document set and the runtime surface (API, gateway, orchestrator, Dockerfiles, nginx, compose), ran the 66 backend tests, and grepped both the tree and the **full git history** for credential material.

## What was good
Typed contracts end to end, runtime model discovery and health checks, graceful provider degradation, an offline replay mode, strict egress discipline (one egress tool, canary and live-credential queries dropped by the gateway), and CI that reads keys from GitHub Secrets.

## What blocked a public release
Ordered by severity, each a measured fact:
- **Live secrets in git history.** Fixed with a `git-filter-repo` purge script; I re-checked the history afterwards.
- **No authentication** on the demo surface, with a Cloudflare tunnel and exposed ports. Strangers could spend model credits, read captured secrets, and use the backend as a proxy into my network.

## Lesson
"Works" and "safe to expose" are different bars. Write the audit before someone asks, and check history, not just the working tree.

TODO: confirm you rotated the keys that were in history, and say so here.
$md$,
 ARRAY['Security','Git','Audit','DevOps','Sandbox Siege'], 'draft', '2026-09-20T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'self-audit-hackathon-project-production-readiness');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Running AI jobs from cron safely: opt-in, isolation and timeouts', 'ai-cron-jobs-opt-in-isolation-timeouts',
 'Vercel Cron calling a Supabase Edge Function, and the three fixes my AI organiser needed.',
$md$
## The setup
lifeOS has a Vercel Cron route that forwards to a Supabase Edge Function, authenticated with a shared secret in an `x-cron-secret` header. The function sends task reminders and runs an AI "brain dump" organiser.

## Three problems, three fixes
1. **It ran for everyone.** The organiser must be **opt-in** and isolated **per user**, so no one's notes are processed or mixed with another's without consent.
2. **It timed out.** The dispatcher gave up before the AI call finished. Fix: respond to the dispatcher first and finish the work asynchronously.
3. **Auth on the organiser.** Auto-organise needed a proper auth check rather than trusting the cron path.

## Lesson
A cron endpoint is a public URL with a secret. Authenticate it, make AI features opt-in, and never make the scheduler wait for the model.
$md$,
 ARRAY['Supabase','Vercel','Cron','AI','Security'], 'draft', '2026-09-06T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'ai-cron-jobs-opt-in-isolation-timeouts');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Verifying over-the-air updates with SHA-256', 'ota-updates-sha256-checksum',
 'Adding a checksum to version.json, with a fallback hash, so an update cannot be silently corrupted.',
$md$
## Context
lifeOS ships updates over the air to its native apps. An update is code you run, so it should be verified before it is applied.

## What I changed
- `version.json` now includes a **SHA-256 checksum** of the bundle.
- If the manifest has no checksum (older releases), the client falls back to **hashing the download itself**.
- Local notification scheduling is **debounced**, so applying an update doesn't trigger a burst of reschedules.

## Lesson
Publish the hash next to the artifact, verify before applying, and keep a fallback for older manifests. A checksum catches corruption; if you need to stop tampering too, sign the manifest.
$md$,
 ARRAY['Security','Mobile','Updates','lifeOS'], 'draft', '2026-10-11T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'ota-updates-sha256-checksum');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Offline-first auth: do not wipe the session when the network drops', 'offline-first-auth-session-wipe',
 'A bug that logged users out whenever they opened the app offline.',
$md$
## The bug
Opening lifeOS without a connection could clear the session and redirect to login, even though the user had a valid session cached on the device.

## Cause
Auth treated "could not reach the server to refresh the token" the same as "the token is invalid".

## Fix
Distinguish the two: a network failure keeps the cached session and the offline queue running; only an explicit auth rejection from the server signs the user out. I also corrected copy that said data was stored locally only, when the app syncs to Supabase and keeps an offline cache.

## Lesson
In an offline-first app, "no answer" is not "no". Treat connectivity errors and authorisation errors as different states.
$md$,
 ARRAY['Auth','Offline-first','Supabase','React','lifeOS'], 'draft', '2026-09-30T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'offline-first-auth-session-wipe');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Building a missed-prayers tracker: four madhabs and a lunar calendar', 'qadaa-missed-prayers-tracker',
 'Modelling qadaa (make-up prayers) with different schools of thought and a pace you can actually keep.',
$md$
## The feature
A dynamic tracker for missed prayers in lifeOS. It supports the **four madhabs** (the schools differ on details that change the count), uses a **lunar calculation** for the period to make up, and tracks your **pace** with a **dual velocity** view.

## Why it was interesting
It is a small domain-modelling problem: rules differ by school, dates come from a lunar calendar, and the useful output is not a number but a plan ("at your current pace you will finish by...").

TODO: add the rule differences you encoded and how pace is calculated. Only you know these.

## Lesson
Put the rules in data, not in `if` statements, so a different school is configuration, not a rewrite.
$md$,
 ARRAY['React','TypeScript','Product','lifeOS'], 'draft', '2026-10-31T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'qadaa-missed-prayers-tracker');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Background SMS and screen-time sync on Android, built with CodeMagic', 'android-background-sync-codemagic',
 'Autonomous Android sync for bank SMS and screen time, plus the build fixes it took to ship.',
$md$
## What I added (v2.2.5)
- **Autonomous background sync** of bank SMS and screen time on Android, plus launcher shortcuts.
- **One-tap automations** for bank SMS and Apple Health sleep sync, with a native OAuth callback and habit seeding.
- A **CodeMagic** workflow to build the app.

## Build fixes that followed
Shipping it exposed the usual CI problems: the APK needed **JDK 21**, the Android job needed a newer **Node version**, a typecheck failed on proxy DNS types, and the Supabase migrations needed base tables and idempotent statements (see the migration post).

## Lesson
Native builds fail for environmental reasons (toolchain versions), not code. Pin versions in CI and treat the first green build as the real milestone.

TODO: add how the SMS parsing and consent flow work.
$md$,
 ARRAY['Android','CI/CD','CodeMagic','Mobile','lifeOS'], 'draft', '2026-10-11T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'android-background-sync-codemagic');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'One Supabase MCP server, four AI clients', 'supabase-mcp-across-ai-clients',
 'How I wired the same MCP server into Claude Code, VS Code and Gemini CLI.',
$md$
## What MCP gives you
The Model Context Protocol lets an AI client call tools on a server. Wire a database MCP server in once and your assistant can inspect schemas and run queries instead of guessing from pasted snippets.

## My setup
- **Project-level** `.mcp.json` in the Servixa repo, for Claude Code.
- **VS Code** user config pointing at the hosted Supabase MCP endpoint.
- **Gemini CLI** configured with the Supabase server (via `npx`) and a design tool server (Stitch).
- `mcp-remote` for clients that only speak stdio, bridging to a remote server.

## What to watch
- Scope what the server can do, and point it at a dev project, not production.
- Per-client config files drift. Keep one source of truth and note which clients have which servers.

TODO: add one concrete task where the MCP server saved you time, and one where it got in the way.

## Lesson
MCP is a thin standard, so the work is in access control and keeping configs consistent.
$md$,
 ARRAY['MCP','Supabase','Claude Code','AI Agents','Tooling'], 'draft', '2026-10-09T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'supabase-mcp-across-ai-clients');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Generating a 19-session red-team course with Claude Code and python-pptx', 'red-team-course-slides-claude-code-python-pptx',
 'How I produce slide decks and facilitator guides for the EDUX Red Team course from code.',
$md$
## The course
EDUX Red Team is a 19-module, 60-hour curriculum: 20% theory, 60% hands-on labs and 20% team simulation, taught in 3-hour sessions. It runs from foundations and Linux, through networking, recon, cryptography, exploitation and web attacks, to Active Directory, social engineering, Python for pentesters and a capstone simulation.

## The pipeline
- One **build script per session** (`build_session12.py`, `build_session14.py` and so on) generates the deck with `python-pptx`.
- A shared **rules file** (`AGENTS.md`) defines the design system (16:9, dark theme) and content constraints, so every deck Claude Code generates looks the same.
- Each heavy session also gets a **facilitator guide** in Markdown.
- Finished decks move to a `done/` folder.

## Why code instead of dragging boxes
A deck is just structured content. Scripts make it repeatable, reviewable in a diff, and easy to restyle in one place.

## Lesson
Give an AI assistant explicit rules and a repeatable build, and it produces consistent work. Review the content yourself, because you are the one standing in front of the class.
$md$,
 ARRAY['Claude Code','Python','Teaching','Cybersecurity','Automation'], 'draft', '2026-10-16T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'red-team-course-slides-claude-code-python-pptx');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Teaching Kerberos the week after I learned it', 'teaching-kerberos-prep-with-claude',
 'How I prepare to teach a topic I do not know yet: summary first, then slides, then labs.',
$md$
## The situation
The next session was Active Directory attacks: Kerberos, credential attacks and lateral movement, and I knew nothing about Kerberos.

## My process
1. **Ask for a plain-language summary first**, aimed at me, before any slides.
2. **Review the slides for clarity**: can a student who has never seen a ticket-granting ticket follow the flow?
3. **Build the lab around the concepts**, so students see a ticket request on the wire before they attack one.
4. **Write the facilitator guide last**, once I can explain it without notes.

## What it taught me
Preparing to teach is the fastest way to learn. An AI assistant is useful for the summary and for spotting jargon, but I still checked every claim against documentation, because I would be the one answering questions.

TODO: add one misconception students had and how you handled it.
$md$,
 ARRAY['Kerberos','Active Directory','Teaching','Claude Code','Cybersecurity'], 'draft', '2026-10-16T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'teaching-kerberos-prep-with-claude');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Redesigning my portfolio so it stops looking AI-generated', 'portfolio-redesign-spec-sheet',
 'Replacing glassmorphism with a hairline-ruled spec-sheet layout and one accent colour.',
$md$
## The problem
My portfolio looked like every AI-generated site: glow blobs, tilt cards, a cursor trail, a shimmer button and morphing modals.

## What I changed (23 Oct 2026)
- Removed the glassmorphism. The new look is a **hairline-ruled layout**: warm near-black, Archivo and JetBrains Mono, **one orange accent**.
- Rebuilt every page on shared `PageHeader`, `Section`, `TagFilter` and `Modal` components.
- Replaced the certificate carousel with a scannable grid, and badges with a list.
- Added an endless, typed **activity log** on the home page and an orange page wipe between routes.

## Why
A portfolio is read by people deciding quickly. Restraint, consistent structure and real content do more than effects.

## Lesson
Pick a few constraints (one accent, two fonts, one grid) and let them do the design work.
$md$,
 ARRAY['Design','React','Tailwind','Portfolio','UI/UX'], 'draft', '2026-10-23T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'portfolio-redesign-spec-sheet');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Treat a broken image as absent: stopping layout jumps in modals', 'broken-images-as-absent-layout-jump',
 'Probing images before a dialog opens so it never opens at the wrong size.',
$md$
## The problem
Many of my S3 images returned 404. Project, certificate and hobby dialogs opened, then jumped when the image failed or loaded late, and some showed ugly placeholders.

## The fix
A shared `imageProbe` helper checks each image **before** the dialog opens and reserves its size. A missing or broken image is treated as if it were not there at all: the dialog opens centred at its final size, and broken badge art is hidden instead of replaced. Probes are warmed on page load, so opening a dialog is instant.

## Lesson
Decide what exists before you render, not after. Layout stability is mostly about not changing your mind mid-paint.
$md$,
 ARRAY['React','UX','Performance','Frontend'], 'draft', '2026-10-23T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'broken-images-as-absent-layout-jump');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Remote power control for a laptop over MQTT and Home Assistant', 'mqtt-laptop-power-agent-home-assistant',
 'A tiny Python daemon that lets Home Assistant shut down or restart my laptop.',
$md$
## The idea
Control my Ubuntu laptop from the Home Assistant dashboard on the homelab: shutdown and restart from my phone.

## How it works
- A small Python daemon (`paho-mqtt`) connects to the **Mosquitto broker** on the Batcave.
- It subscribes to `hassagent/laptop/command/shutdown` and `.../restart` and runs `systemctl poweroff` or `systemctl reboot`.
- It publishes `online` to an availability topic with a **last-will message** of `offline`, so Home Assistant always knows if the laptop is reachable.
- It runs as a **systemd service** with `Restart=always`.

## Security notes
Anything that can publish to those topics can power off the machine, so keep the broker on a private network, require credentials, and limit topics with ACLs.

## Lesson
Last-will messages give you presence detection for free. Plan for who is allowed to publish before you expose a command topic.
$md$,
 ARRAY['MQTT','Home Assistant','Python','systemd','Homelab'], 'draft', NULL
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'mqtt-laptop-power-agent-home-assistant');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Enumerating a Windows Server 2016 practice box with Nmap', 'nmap-enumeration-windows-server-2016-lab',
 'What a default scan of an intentionally vulnerable Windows machine tells you before you touch anything.',
$md$
## Scope
A practice machine in a training lab, scanned with `nmap -sC -sV`. Only attack systems you own or have written permission to test.

## What the scan showed
- **995 of 1000 ports filtered**, five open: 80, 135, 139, 445, 3389.
- **IIS 10** on port 80, with the `TRACE` method enabled.
- **SMB on 445** identified as Windows Server 2016 Standard Evaluation, with **guest** access available and message signing enabled but **not required**.
- **RDP on 3389**, whose certificate leaked the computer and domain names.

## How to read it
Each open service is a question. IIS suggests an uploadable web root; SMB with guest access suggests readable shares; the NetBIOS and RDP details confirm the OS and the host name without a single authentication attempt.

## Lesson
Most of the work is reading. A careful enumeration tells you where to look next, and it also tells you what to recommend in the report.

TODO: add what you found in the shares and how you wrote it up.
$md$,
 ARRAY['Nmap','Windows','SMB','CTF','Cybersecurity'], 'draft', '2026-09-16T01:53:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'nmap-enumeration-windows-server-2016-lab');
