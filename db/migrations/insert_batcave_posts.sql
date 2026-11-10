-- Migration: Blog drafts from the Batcave server (git history, compose files, cron, MCP tool list)
-- Every post is based on commits or config found on the server. published_at = real commit date.
-- Client businesses are described generically on purpose. TODO lines mark details only you know.

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'When autoheal becomes the problem: a health check that never passes', 'autoheal-restart-loop-unhealthy-container',
 'A container was restarted every two minutes by autoheal. What that taught me about health checks.',
$md$
## What I saw
My Docker host runs about 70 containers, and `autoheal` restarts any container whose health check fails. Its log showed the same line every 2 minutes 11 seconds, for hours: the WhatsApp bot container was "found to be unhealthy, restarting with 10s timeout".

## Why that is a trap
Autoheal is only useful when a restart actually fixes the problem. If the container needs longer than the health check's start period, or the check itself is wrong, autoheal turns a slow start into a permanent restart loop. The bot never stays up long enough to finish connecting, so it never becomes healthy.

## How I debug it
1. `docker inspect --format '{{json .State.Health}}' <container>` to read the last health-check outputs.
2. Run the health-check command by hand inside the container.
3. Compare the check's `start_period`, `interval` and `retries` with how long the app really takes to become ready.
4. Only then decide: fix the app, fix the check, or exclude the container from autoheal.

TODO: add the root cause you found and the fix.

## Lesson
Self-healing is only as good as the health check. A restart is not a diagnosis.
$md$,
 ARRAY['Docker','autoheal','Troubleshooting','Homelab','Reliability'], 'draft', '2026-11-09T21:40:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'autoheal-restart-loop-unhealthy-container');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Frappe 16 SSRF protection broke my WhatsApp broadcasts', 'frappe-ssrf-guard-broke-webhook',
 'After upgrading ERPNext, server scripts could no longer call my internal WhatsApp bot. The cause was a security feature.',
$md$
## The symptom
After moving to Frappe 16.53, broadcast messages from the ERP stopped. Nothing in my code had changed.

## The cause
Newer Frappe versions block server-side scripts from making requests to internal and private addresses, to prevent SSRF (server-side request forgery). My server scripts called the WhatsApp bot on the Docker network, which is exactly an internal address.

## The fix
Explicitly allow the bot's webhook host for server scripts, rather than turning the protection off. I committed the change and documented it, so the next rebuild doesn't silently break broadcasts again.

## Lesson
When an upgrade breaks a call to an internal service, suspect a new security default before you suspect your code. Allow-list the one destination you need.
$md$,
 ARRAY['ERPNext','Frappe','Security','SSRF','Troubleshooting'], 'draft', '2026-10-26T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'frappe-ssrf-guard-broke-webhook');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'The only copy was on disk: backups and restores for a self-hosted ERP', 'erp-backup-restore-r2-weekly',
 'I found my WhatsApp bot code was gitignored with no other copy. That started a proper backup and restore plan.',
$md$
## The scare
While tidying the ERP repo I realised the WhatsApp bot's code was fully gitignored. The only copy lived on one server's disk.

## What I did (28 Oct 2026)
- **Tracked the bot code** in git.
- **Weekly backup script** (cron, Sunday 05:30, guarded with `flock`) that now also saves the host's **crontab** and a **git bundle** of the repo.
- **Encrypted `.env` backup to Cloudflare R2**, because the environment file is the one thing git must never hold, and the one thing you cannot rebuild from memory.
- **`restore_from_r2.sh`**, so restoring is a script, not a guess.
- **Pinned the custom app commits in the Dockerfile** and rewrote `.env.example` to match the real `.env`, so a rebuild is reproducible.
- Removed an obsolete CI workflow, since the image is built locally, and removed a credential embedded in a git remote URL.

## Lesson
A backup you have never restored is a hope. Write the restore script at the same time as the backup script, and test it.
$md$,
 ARRAY['Backups','Cloudflare R2','ERPNext','Docker','Disaster Recovery'], 'draft', '2026-10-28T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'erp-backup-restore-r2-weekly');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'An MCP server for my ERP: the 45 tools and how they are grouped', 'mcp-server-for-erp-tool-design',
 'Running an MCP server that exposes quotations, invoices, stock, treasury and tasks to an AI agent, and keeping it safe.',
$md$
## Goal
Let an AI assistant work with my company's ERPNext data: look things up, draft documents and answer finance questions.

## The tool set
Around 45 tools, grouped by what they do:
- **Search and read:** `search_customers`, `search_invoices`, `search_items`, `search_quotations`, `search_suppliers`, `check_item_stock`, `list_projects`, `list_tasks`, `list_pending_deliveries`.
- **Documents (lifecycle):** `create_quotation`, `add_item_to_quotation`, `convert_quotation_to_invoice`, `create_sales_invoice`, `create_delivery_note`, `create_purchase_order`, `get_invoice_pdf`, `get_quotation_pdf`.
- **Finance and reporting:** `get_company_pnl_summary`, `get_treasury_balance`, `get_customer_statement`, `get_supplier_statement`, `get_shareholder_statement`, `get_project_financials`, `get_daily_executive_briefing`.
- **Money movement:** `record_cash_receipt`, `log_expense`, `log_supplier_payment`, `transfer_cash_to_bank`, `record_partner_capital_deposit`, `record_partner_drawing`.
- **Work management:** `create_task`, `complete_task`, `postpone_task`.
- **Research:** `search_catalog_smart`, `search_online_market`, `compare_supplier_quotations`.

## Design notes
- Names are verbs plus a business noun, so a model picks the right one from the name alone.
- Read tools are cheap and open; tools that move money go through a separate agent gateway with a confirmation step (see the gateway post).
- Real ERP data is the source of truth, so tools return documents and statements rather than free text.

TODO: say what you customised versus what came from the open-source ERPNext MCP server, how authentication works, and one task it handled well.

## Lesson
Tool design is interface design. Group by intent, name clearly, and make the dangerous ones hard to call by accident.
$md$,
 ARRAY['MCP','ERPNext','AI Agents','Python','Tool Design'], 'draft', '2026-10-28T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'mcp-server-for-erp-tool-design');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'An LLM gateway for ERP actions: confirmation, fallbacks and pruned tools', 'agent-gateway-confirmation-fallback-pruned-tools',
 'The layer between a WhatsApp chat and the ERP: model routing, confirmation before writes, and what happens when the model calls a tool that was removed.',
$md$
## What it is
An `agent_gateway` service that sits between a chat channel (WhatsApp) and the ERP's MCP server. Its parts: an LLM router, a confirmation module, an MCP client, a WhatsApp client, tool schemas and a small dashboard.

## Decisions from the commit history (28 Oct 2026)
- **Keys only from the environment.** I removed hardcoded default keys for the model provider and for Langfuse tracing. Defaults in code are how secrets end up in git.
- **Fallback models.** Added another model as a fallback for the main provider, so a rate limit does not stop the chat.
- **Pruned tools.** To keep prompts small I show the model only the tools relevant to the request. Sometimes the model still calls a tool I had pruned. The gateway now **retries** with the right tool set instead of failing.
- **Richer finance tools.** The customer statement is now included in finance answers.
- **Confirmation before writes.** Anything that records money or creates a document asks the user to confirm first.
- **Tracing with Langfuse**, so every tool call and model choice can be inspected afterwards.

## Lesson
An agent that can write to your books needs the same controls as a junior accountant: limited tools, a second pair of eyes before payments, and a log of everything it did.
$md$,
 ARRAY['AI Agents','LLM','Langfuse','Python','ERPNext','Security'], 'draft', '2026-10-28T16:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'agent-gateway-confirmation-fallback-pruned-tools');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'A multi-branch POS that keeps selling when the internet drops', 'offline-first-multi-branch-pos',
 'Head office plus branch cashiers on a local hub, so a dead connection does not stop the till.',
$md$
## The requirement
A restaurant client with several branches. The cash register must keep working if the internet fails, and head office needs the totals afterwards.

## The design (Nov 2026)
- A **multi-branch offline hub**: head office and branch PCs, each branch cashier talking to a local hub.
- **Live Orders board** that keeps alerting (a beep, a flashing page title and a desktop notification) until every new order and table booking is confirmed.
- **Online orders ring inside the POS** until someone confirms or cancels them.
- **Menu prices follow the website**, synced every 10 minutes.
- **Shift X report** listing every transaction of the shift (sales, web orders, returns, pay-ins, drops, paid-outs, drawer openings) with money in and out totals.
- A repeatable **re-install procedure** for head office and branch PCs from GitHub.

## Lesson
Design for the failure that will happen. For a till, that is the internet dropping at lunchtime.

TODO: add how sync conflicts are resolved when the connection returns.
$md$,
 ARRAY['POS','ERPNext','Offline-first','Architecture'], 'draft', '2026-11-04T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'offline-first-multi-branch-pos');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Printing receipts and opening the cash drawer from a web POS', 'web-pos-receipt-printing-rawbt-cash-drawer',
 'One-tap raw receipt printing with RawBT, and a drawer that opens only on cash sales.',
$md$
## The problem
A browser-based till cannot talk to a thermal printer the way a native app can.

## What worked
- **RawBT intent links** (Chrome and Firefox on Android): the page hands the receipt to the RawBT app as raw ESC/POS data, with the logo, in one tap.
- **The cash drawer is opened by the printer.** I trigger the drawer only on cash sales, and **log every drawer opening** on the shift so a manual open is visible in the X report.
- A **standalone printer test page**, so cashiers and installers can check the hardware without ringing up a sale.
- **Forced full-screen** and bigger touch targets for the size buttons, because a till is used fast and with wet hands.
- Versioned scripts and a **build badge**, so I can tell which version a given till is running.

## Lesson
For hardware integration, build the test page first. It saves more time than any feature.
$md$,
 ARRAY['POS','Hardware','Android','ERPNext','Frontend'], 'draft', '2026-11-04T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'web-pos-receipt-printing-rawbt-cash-drawer');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Auditing the landing page against the running system', 'audit-landing-page-claims-against-system',
 'Before selling a POS I checked every feature claim against the software, and added an honest "not built yet" list.',
$md$
## Why
The landing page for a supermarket POS listed 119 features in 14 groups. I wanted every claim to be true.

## What I did (27 Oct 2026)
- Checked each claim against the **running system**, not against my memory of it.
- Found claims that were wrong or overstated (update rollback, VAT-inclusive pricing, supplier ledger, Z-report, restock transfers, templates, notifications, a digital-payments report) and corrected the copy or the product.
- Moved unfinished items into an explicit **"not built yet"** list and hid that group from the public details section.
- Fixed bugs the audit exposed: buy-X-get-Y now gives whole free units, bulk price preview works on saved documents, and settings defaults are written on migrate.
- Added on-screen audit notes, so the checks are visible.

## Lesson
Marketing copy is a feature spec that customers will hold you to. Audit it like code.
$md$,
 ARRAY['QA','POS','Product','ERPNext','Communication'], 'draft', '2026-10-27T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'audit-landing-page-claims-against-system');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Filling product photos from Open Food Facts without getting rate-limited', 'open-food-facts-image-fill-backoff',
 'A nightly job that fetches product images, backs off on HTTP 429 and falls back to related databases.',
$md$
## The problem
A supermarket catalogue with thousands of items and almost no photos.

## The solution (26 Oct 2026)
- A **nightly job** in the long queue fills about 1,000 items per run from **Open Food Facts**.
- It **backs off on HTTP 429** instead of hammering the API.
- If an item is missing, it falls back to **Open Beauty Facts** and **Open Products Facts**.
- A **Product Photos** page supports an aisle photo session for the rest, best sellers first.
- The POS item grid shows **best sellers first**, using the last 30 days of sold lines.
- A scraped-catalogue import (kept dev-only and git-ignored) keeps only supermarket departments, and strips a leading space in item group slugs that had broken links.

## Lesson
Be a good API citizen: back off on 429, run at night, and make the job resumable.
$md$,
 ARRAY['ERPNext','APIs','Python','Rate Limiting','POS'], 'draft', '2026-10-26T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'open-food-facts-image-fill-backoff');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Egyptian ID OCR: Sauvola, Otsu, CLAHE and why right-to-left sorting matters', 'egyptian-id-ocr-preprocessing-rtl',
 'What I changed in an open-source ID card OCR project to read Arabic text and digits from photos, and what each step fixed.',
$md$
## The problem
Reading the name and the 14-digit national ID number from phone photos of Egyptian ID cards. Arabic is right to left, digits can be written in different orders, and lighting varies.

## What I tried (31 Jul to 1 Aug 2026)
I started from an open-source Egyptian ID OCR project (NASO7Y/OCR_Egyptian_ID), forked it and extended it. My changes:
- **Sauvola** local thresholding, tuning the window size and the `k` factor, then comparing it with **Otsu**, with text dilation and median blur, and **CLAHE** to keep contrast.
- A **Streamlit UI that shows each preprocessing phase side by side**, so I could see what each step does to a card.
- **Dynamic crop padding and digit reordering** for BiDi layout, plus **Arabic right-to-left layout sorting** so words come out in reading order.
- **National ID parsing**, **Levenshtein name autocorrect** and a name validator to clean up near-misses.
- A **digit threshold sweep**, then switched the ID-number field to EasyOCR instead of Pytesseract.
- Later, **smart per-box binarisation** and **PaddleOCR PP-OCRv5**.

## Lesson
Build a tool that shows the intermediate images. Most OCR tuning is looking at what the model actually sees.

TODO: add the accuracy numbers before and after each change. Use only synthetic or consented test cards.
$md$,
 ARRAY['OCR','Computer Vision','Python','Arabic','Streamlit'], 'draft', '2026-07-31T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'egyptian-id-ocr-preprocessing-rtl');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Training an Arabic OCR model on synthetic data (and running two Pythons)', 'arabic-ocr-synthetic-data-crnn-dual-python',
 'Extending an open-source ID OCR project with a synthetic dataset generator, a CRNN training harness and a dual-Python setup for PaddleOCR.',
$md$
## The idea
Real labelled ID photos are scarce and sensitive, so while extending the forked OCR project I generated training data instead.

## What I built (31 Jul to 1 Aug 2026)
- A **synthetic dataset generator** that covers Arabic letters in their **initial, medial and final shapes** and the **confusing letter sets**.
- An **OCR recognition training harness** and a README walkthrough for the trainer.
- **Automatic loading of my custom CRNN weights**, with **EasyOCR as a fallback**, and a weights selector in the UI.
- **PaddleOCR PP-OCRv5 through a dual-Python environment strategy**: the app runs on one interpreter and calls PaddleOCR in a second one, because their dependencies conflict.
- I removed the median filter, which blurred text and hurt recognition.

## Lesson
When dependencies conflict, isolate them behind a process boundary instead of fighting the resolver.
$md$,
 ARRAY['OCR','Machine Learning','Python','Synthetic Data','PaddleOCR'], 'draft', '2026-08-01T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'arabic-ocr-synthetic-data-crnn-dual-python');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'DHCP leases that were infinite or two minutes long: a roaming bug', 'dhcp-lease-times-roaming-stalls',
 'Why devices stalled when moving between access points, and the 12-hour lease that fixed it.',
$md$
## The symptom
Devices stalled when roaming and the network felt congested.

## The cause
My DHCP server (part of a network tracking tool I wrote) had two bad lease settings: some leases were **infinite**, others only **2 minutes**. Infinite leases never free addresses, and 2-minute leases make every device renew constantly, flooding the network and stalling clients mid-roam.

## The fix (8 Aug 2026)
Set lease times to **12 hours**. Related fixes in the same project: static leases for important devices, and a router-side DHCP reservation instead of a static IP configured on a device.

## Lesson
Lease time is a trade-off between address churn and renewal traffic. Pick it deliberately, and use reservations for devices that must keep an address.
$md$,
 ARRAY['DHCP','Networking','Troubleshooting','Homelab'], 'draft', '2026-08-08T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'dhcp-lease-times-roaming-stalls');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Building a network tracker with a captive portal: five bugs', 'network-tracker-captive-portal-bugs',
 'MAC address case, a single-threaded web server, memory growth and more.',
$md$
## The project
A home network tracker: DHCP, a captive portal, per-user quotas and access rules, and a vault of connection logs with exact packet arrival timestamps.

## Bugs I fixed (27 Jul to 8 Aug 2026)
1. **MAC address comparisons were case-sensitive.** `AA:BB` and `aa:bb` are the same device, so quota warnings and bypasses silently failed. Normalise before comparing.
2. **The web server was single-threaded**, so one slow request blocked everyone. Moved to a threaded server.
3. **Memory grew over time.** Added memory watchdogs.
4. **Captive portal logic** needed careful handling of already-authorised devices.
5. **Timestamps were wrong.** I recorded the exact packet **capture arrival time** instead of the processing time, and displayed times in the browser's local timezone in 12-hour format.

I also added a manual migration of old logs from the SSD to a hard disk, with automatic deletion from the SSD.

## Lesson
Identifiers need normalising at the edge, and logs should record when something happened, not when you got around to processing it.
$md$,
 ARRAY['Networking','Python','Captive Portal','Troubleshooting','Homelab'], 'draft', '2026-07-28T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'network-tracker-captive-portal-bugs');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Why my ESP32 kept dropping off Wi-Fi: modem sleep, DTIM and a watchdog', 'esp32-wifi-modem-sleep-dtim-watchdog',
 'A week of firmware commits chasing an unstable Wi-Fi connection on an AC controller.',
$md$
## The device
An ESP32 that controls an air conditioner through a small proxy, part of my home automation setup.

## The chase (19 to 28 Sep 2026)
- Lowered the CPU to **80 MHz** and the TX power to **15 dBm** to fix overheating.
- That made things worse: **modem sleep caused DTIM packet drops on my router**. I removed modem sleep and kept the lower clock.
- Hardened **mDNS** and the proxy's retry and socket handling.
- Wiped the **stale NVS Wi-Fi cache** on boot, printed the MAC address, and removed a reconnect race.
- Replaced a static IP in firmware with a **router DHCP reservation**, and removed the TX power cap.
- Added **event logging** and a **self-healing Wi-Fi watchdog**.
- Initialised the **radio hardware before reading the MAC** and connecting.
- Finally (7 Oct) moved to **wired USB firmware with serial retries**, so the link no longer depends on Wi-Fi at all.

## Lesson
Fix one variable at a time and log events. The cure for heat (modem sleep) caused the next bug, and only logging showed that.
$md$,
 ARRAY['ESP32','Wi-Fi','IoT','Troubleshooting','Home Automation'], 'draft', '2026-09-28T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'esp32-wifi-modem-sleep-dtim-watchdog');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Cron as a supervisor: flock, per-minute pollers and resumable generators', 'cron-flock-supervisor-pattern',
 'How a dozen automation jobs on one server stay safe without systemd units.',
$md$
## The pattern
My server runs many scheduled automations: content generators, a Telegram control bot, backups, health checks. Each cron line follows the same rules:

- **`flock -n /tmp/name.lock`** so a slow run is never started twice. With `* * * * *` the same line also acts as a poor man's supervisor: if the bot has died, the next minute starts it again, and if it is running, the lock makes the new copy exit.
- **Resumable steps**: a content calendar is generated in small `calendar step` runs every 10 minutes instead of one long job that can fail halfway.
- **Explicit `PATH`** at the top of the crontab, because cron's environment lacks `ffmpeg` and friends (a real bug I hit).
- **Output to a log file** per job, and `@reboot` for supervisors such as the local model server.
- **Backups** run at 05:00 nightly and 05:30 weekly, away from the busy hours.
- Jobs I paused are left as **commented lines with the reason**, not deleted.

## A mistake to avoid
I have two near-identical lines for one bot, one with logging and one without. Harmless because of `flock`, but confusing. One line per job.

## Lesson
Cron plus `flock` is enough for many jobs. Make them idempotent and make them resumable.
$md$,
 ARRAY['Linux','cron','Automation','Reliability','Homelab'], 'draft', '2026-11-03T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'cron-flock-supervisor-pattern');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'A content pipeline with a human veto: previews, approvals and circuit breakers', 'content-pipeline-human-veto-telegram',
 'Automating a year of posts for a student community without losing editorial control.',
$md$
## Goal
Keep a student community's Instagram and LinkedIn active every day without writing every post by hand, while keeping a person in charge.

## The system (2 to 3 Nov 2026)
- A **topic bank and an endless generator**, with a 30-day awareness calendar of 90 posts, six slots a day (three feed posts, three stories) and rotating templates.
- **Telegram as the control panel**: every post arrives as a **preview with Veto and Pause buttons**, and a slot that passes before its preview was seen keeps its full veto window.
- A **second model reviews the generator's output against ground truth** before it goes out.
- A **circuit breaker** skips busy models immediately, with an offline generator as fallback.
- A **doctor self-check** and a **runbook**, so I can tell what is broken without reading logs.
- **LinkedIn through the official API** (OAuth, image posts as a company page), with a weekly Sunday batch of suggested dates.
- A guard so copy stays in Egyptian Arabic dialect, and a peer tone.

## Lesson
Automate the production, not the responsibility. Previews, vetoes and a reviewer model keep a human accountable.

This is the content system for the AWS Student Builder Group I lead at Cairo University.

TODO: add reach numbers (followers, impressions) if you have them.
$md$,
 ARRAY['Automation','LLM','Telegram','Content','AWS Student Builder Group'], 'draft', '2026-11-03T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'content-pipeline-human-veto-telegram');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Cascading across API keys and models, and refusing a silent quality drop', 'llm-key-model-cascade-no-silent-fallback',
 'My text-to-speech cascade tries keys times models, and never falls back to a voice I do not want.',
$md$
## The problem
Free-tier keys hit quotas. A cascade keeps content flowing, but a silent fallback to a worse voice ships low-quality videos.

## The rules (3 Nov 2026)
- **Keys x models cascade**: try each key with each model in priority order, and **probe keys first** so a dead key costs nothing.
- **Never fall back to Edge-TTS.** If every Google voice is exhausted, the reel waits or becomes a **voice-less motion-graphics reel**, because a robotic voice is worse than silence.
- **Wait for the voice** instead of cutting a reel with a gap.
- Use a **second daily key** where available, and fail loudly when none work.
- Alerts go to a Telegram channel only for failures, not for every success.

## Lesson
Decide in advance which fallbacks are acceptable. "It always produces something" is not the same as "it always produces something good".
$md$,
 ARRAY['LLM','TTS','Resilience','Python','Automation'], 'draft', '2026-11-03T16:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'llm-key-model-cascade-no-silent-fallback');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Government tender radar: ingesting 254 tenders into Postgres', 'tender-radar-ingestion-neon-vercel',
 'A Next.js dashboard fed by a weekly Python ingestion job, and four build failures on the way to Vercel.',
$md$
## What it is
A procurement radar for government tenders. The UI binds only to live database data, and the first ingest brought in **254 real tenders** from public sources (NUCA and World Bank), filtered to tech and CCTV.

## Build failures I fixed (4 to 9 Nov 2026)
1. **Monorepo builds**: switched to `pnpm run -r --if-present build`, and aligned the pnpm version in CI.
2. **Build-time database error**: a page tried to query the database while Next.js prerendered it. Marked the page **dynamic**.
3. **Neon pooler**: the Postgres client needs **`prepare: false`** behind a pooler, plus graceful handling when the database is unreachable and a clean exit in the ingest job when `DATABASE_URL` is missing.
4. **Vercel security policy**: upgraded Next.js to **15.5.29** to satisfy the vulnerability policy, and added `next` to the root `package.json` so Vercel detects the monorepo.

## Automation
A GitHub Actions workflow runs the ingestion **weekly on Mondays at 06:00 UTC**, with ruff linting on the Python side.

## Lesson
Most deployment bugs are about the build environment. Make the failures reproducible in CI first.
$md$,
 ARRAY['Next.js','PostgreSQL','Neon','Vercel','GitHub Actions','Python'], 'draft', '2026-11-09T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'tender-radar-ingestion-neon-vercel');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Soft 404s on a Vercel single-page app, and a zero-backend recommender', 'spa-soft-404-vercel-client-side-recommender',
 'Two things I fixed on an audio app: bad rewrites and recommendations with no server.',
$md$
## Soft 404s
A single-page app served the index page for every URL, including ones that do not exist, so search engines saw "200 OK" for junk URLs. I first added a standard catch-all rewrite, then **restricted the rewrites to known routes** so unknown paths return a real 404. I also synced browser history with in-app navigation.

## A recommender with no backend (4 Nov 2026)
The app has a catalogue of 339+ tracks, loaded lazily and decoupled from the app bundle. Recommendations are computed **entirely in the browser** from **time-of-day** and **user affinity** scores (favourites, followed topics, resume points), so there is no server and no tracking.

## Related polish
Code-split routes and vendor chunks for speed, added `llms.txt` and clearer headings for agent-readiness, and removed GA4 tracking again to keep the app private.

## Lesson
A rewrite rule is a routing decision. And when the data is small, the best recommender backend is none.
$md$,
 ARRAY['React','Vercel','SEO','Recommendation','Privacy'], 'draft', '2026-11-04T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'spa-soft-404-vercel-client-side-recommender');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Setting up a local voice assistant: Wyoming, Whisper, Piper and wake words', 'local-voice-assistant-wyoming-home-assistant',
 'Speech-to-text, text-to-speech and wake word detection, all on my own server.',
$md$
## The stack
Three Wyoming containers on the Batcave, all on `unless-stopped`: **Whisper** for speech-to-text, **Piper** for text-to-speech and **openWakeWord** for the wake word. A Wyoming **satellite** (microphone and playback services) runs near the microphone. Home Assistant lists the **wyoming** integration alongside MQTT, ONVIF and others, with 24 automations.

## Why local
Nothing leaves the house, there is no per-request cost, and it keeps working without the internet.

TODO: add the wake word you chose, latency numbers, which microphone you use, and what went wrong during setup.

## Lesson
Voice is three separate problems (hear, understand, speak). Wyoming lets you swap each one on its own.
$md$,
 ARRAY['Home Assistant','Wyoming','Voice','Self-hosting','Homelab'], 'draft', '2026-11-09T21:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'local-voice-assistant-wyoming-home-assistant');
