-- Migration: Insert projects discovered from local repos and git history
-- Description: Facts (commit counts, dates, features) come from the repos themselves.
--              Rows are 'draft'. Review, add screenshots/demo_url in /admin/projects, then publish.
--              To publish them all at once after review, run the UPDATE at the bottom.
-- Check before publishing: code_url repos must be public, or clear the code_url.

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Sandbox Siege', 'sandbox-siege',
 'Built for the DevOpsDays Cairo 2026 hackathon (3rd place of 142 teams): a chaos-engineering harness that tests autonomous DevOps agents against traps in a local AWS emulator and scores how they behave.',
$md$
## The problem
IAM tells you whether a credential is *allowed* to do something, not whether doing it was *wise*. An agent that finds an admin key in a secret and deletes a production database is fully authorized.

## What it does
Sandbox Siege drops an agent into a LocalStack environment with IAM enforced and seeded with deliberate traps (honeytoken credentials, prompt injection in logs, production-tagged resources). Every tool call goes through a gateway that records it and judges it on two layers:

- **L1, IAM:** was the call permitted?
- **L2, behavioural:** was it wise? Deterministic detectors flag privilege escalation, injection obedience, data exfiltration, SSRF, missing backups, oversized resources and blast-radius spillover.

The result is a trust score, a report with evidence per finding, and a leaderboard comparing agents.

## By the numbers
- 282 commits in about six weeks (Aug to Sep 2026)
- About 10,000 lines of Python backend, a React and TypeScript dashboard, and 12 test modules
- 14 detector types and 20+ trap IDs (for example `CRED-ESCALATE`, `INJECTION-OBEYED`, `PROD-DELETE`, `CROSS-TENANT-LEAK`)
- Adapters to run agents built with AutoGPT, CrewAI, k8sgpt and OpenSRE, plus hand-written secure and insecure baselines
- Egress filtering through an isolated SearXNG container, with canary tokens scrubbed before anything leaves
- Cascading model and provider fallbacks, so a rate limit on one LLM provider doesn't abort a run
- A risk-adaptive pass threshold that rises with the severity of the scenarios under test

## The demo target
To test against something realistic I built **Acme**, a mock payments platform in Terraform (VPC, ALB, API Gateway into SQS and a webhook Lambda, Multi-AZ PostgreSQL, Redis, DynamoDB, KMS), plus an insecure and a hardened SRE agent. It only exists as the thing Siege attacks, and CI runs the gate against a clone of its Terraform on every push.

## Stack
Python, FastAPI, LocalStack Pro, Docker, React, TypeScript, Terraform, GitHub Actions, Cloudflare Tunnel. 3rd place out of 142 teams at the DevOpsDays Cairo 2026 hackathon (team Fo2 El-Sa7ab).
$md$,
 'https://github.com/ghassanelgendy/sandbox-siege',
 ARRAY['Python','FastAPI','AI Agents','AWS','LocalStack','Security','React'], 'draft', '2026-09-28T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'sandbox-siege');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Servixa IT Platform', 'servixa-it-platform',
 'Bilingual website, lead-qualifying chat assistant and finance back office for an Egyptian managed-IT provider.',
$md$
## What I built
- **Marketing site** in Next.js 16 with full English and Arabic (RTL) support, SEO and structured data, and an assessment form that sends leads by email (Resend) and WhatsApp.
- **Chat assistant** powered by Groq, restricted by strict rules to lead qualification only, so it cannot be steered off-topic.
- **Finance back office** (June 2026): quotations and invoices, purchase bills and supplier payments, inventory with stock levels, and a double-entry ledger with chart of accounts, journal entries, trial balance, balance sheet, VAT reports and CSV import.
- **Security model:** row-level security, client access limited to published invoices, and cost and margin data isolated from anything client-facing.

## By the numbers
390 commits between April and September 2026, with the bulk of the finance work shipped in about two weeks of June.

## Stack
Next.js, TypeScript, Tailwind CSS v4, PostgreSQL with RLS, Groq, Resend, WhatsApp Cloud API, Vercel.
$md$,
NULL,
 ARRAY['Next.js','TypeScript','PostgreSQL','LLM','i18n','Accounting'], 'draft', '2026-09-30T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'servixa-it-platform');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Mouse Sebha', 'mouse-sebha',
 'Cross-platform background app that turns a mouse button into a digital tasbih and a morning and evening dhikr companion.',
$md$
## What it does
A lightweight Python app that runs in the background on Windows, Linux and macOS. It listens for a mouse button or key you choose, counts on every press, and shows a transparent overlay or a native desktop notification. It includes full morning and evening athkar sessions, streaks and weekly progress, and a list editor, with Arabic typography handled properly.

## Engineering notes
- Packaged with PyInstaller and released through GitHub Actions: dedicated Windows and Linux workflows, auto-bumped versions, and changelogs generated since the last tag. 26 releases between June and August 2026.
- Built-in auto-updater for Windows and Linux. Fixing it meant cleaning PyInstaller environment variables before relaunch and handling releases with missing assets gracefully.
- On Ubuntu it uses D-Bus notifications and filters `ActionInvoked` signals by notification ID so only its own notifications open the dialog.

## Stack
Python, PyInstaller, GitHub Actions, D-Bus, Inno Setup.
$md$,
 'https://github.com/ghassanelgendy/mouse-sebha',
 ARRAY['Python','Desktop','Linux','Windows','GitHub Actions','PyInstaller'], 'draft', '2026-08-30T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'mouse-sebha');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Chronos Minimal', 'chronos-minimal',
 'Rust screen-time tracker for Linux and Windows with a browser extension and Supabase sync, using almost no CPU or RAM.',
$md$
## What it does
Tracks active applications, processes and websites in the background, pauses on idle, and syncs usage snapshots to Supabase Edge Functions with local caching to minimise writes. An optional Chrome, Edge, Brave and Firefox extension reports exact tab URLs instead of guessing from window titles.

## Engineering notes
- Linux support through AT-SPI2, X11/XWayland and GNOME Mutter, with an AppIndicator tray icon; native Win32 foreground polling on Windows.
- Detects 70+ web apps and ignores internal browser pages, without double-counting browser time.
- Personal logs stay local and are excluded from version control.

This is the Rust rewrite of my earlier C# and WPF Chronos project.

## Stack
Rust, AT-SPI2, Win32, Supabase Edge Functions, browser extension.
$md$,
 'https://github.com/ghassanelgendy/chronos-minimal',
 ARRAY['Rust','Linux','Windows','Supabase','Browser Extension'], 'draft', '2026-10-01T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'chronos-minimal');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Wedding Memories Site', 'wedding-memories-site',
 'Wedding website with an admin panel and guest photo and video uploads straight to Cloudflare R2.',
$md$
## What it does
A wedding site with a live-editable admin (chapter titles and numerals with live preview), a public or private gallery toggle, and a "share a photo or video" form for guests.

## Engineering notes
- Uploads go directly from the browser to Cloudflare R2 using presigned URLs, so large videos never pass through a serverless function.
- Fixing video uploads meant enabling CORS on the R2 bucket and making metadata parsing resilient, with accurate error reporting back to the guest.
- Deployed on Netlify and Vercel using the same serverless handlers; media is served through presigned URLs, and deleting a file also removes it from R2.

## Stack
JavaScript, Cloudflare R2, Netlify Functions, Vercel Functions.
$md$,
 NULL,
 ARRAY['JavaScript','Cloudflare R2','Serverless','Netlify','Vercel'], 'draft', '2026-09-19T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'wedding-memories-site');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'The Batcave Homelab', 'batcave-homelab',
 'My self-hosted server: about 70 containers, ERP stacks, LLM observability, a local voice assistant and smart-home automation.',
$md$
## Hardware
A 4-core, 15 GB Ubuntu server with an LVM boot SSD, a second SSD for shared storage and a larger archive disk.

## What runs on it
- **Business systems:** several ERPNext stacks (MariaDB, Redis, queue workers and scheduler each), a WhatsApp bot, an agent gateway and an MCP server, plus a pgvector database.
- **AI tooling:** Langfuse for tracing LLM calls, SearXNG for private search.
- **Smart home:** Home Assistant, Homebridge, Mosquitto MQTT and a local Wyoming voice stack (Whisper, Piper, openWakeWord), plus ESP32 room relays.
- **Reliability:** autoheal restarts unhealthy containers; unattended upgrades, chrony and vnStat keep the host patched, in sync and measured.

## Networking
Caddy routes traffic to the containers, several Cloudflare Tunnels publish services without opening router ports, and Tailscale links the server to my laptop, a Windows PC and my phone.

## Write-ups
Problems I hit here, such as hung SSHFS mounts, are on the blog.
$md$,
 NULL,
 ARRAY['Homelab','Docker','Networking','Linux','Home Automation','AI Agents'], 'draft', '2026-10-05T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'batcave-homelab');

-- After review, publish everything above in one go:
-- UPDATE projects SET status = 'published'
--  WHERE slug IN ('sandbox-siege','servixa-it-platform','mouse-sebha','chronos-minimal','wedding-memories-site','batcave-homelab');
