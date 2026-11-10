-- Migration: Projects found on the Batcave server (drafts)
-- Facts come from git history, compose files and cron on the server.
-- Client businesses are described generically on purpose. Rename only if the client agrees.
-- TODO markers: confirm the points only you know before publishing.

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'ERP with an MCP Server and AI Agent Gateway', 'erp-mcp-agent-gateway',
 'Self-hosted ERPNext for an IT services company, with an MCP server of about 45 tools and an agent gateway that lets staff run it from WhatsApp.',
$md$
## What it is
A self-hosted ERPNext deployment (18 containers in one Compose project) for Servixa IT, extended so an AI assistant can work with the books safely.

## Parts
- **MCP server** (adapted from an open-source ERPNext MCP server) with about 45 tools: search, quotation-to-invoice lifecycle, delivery notes, purchase orders, statements, treasury, P&L, partner capital, expenses and tasks.
- **Agent gateway** in Python: LLM router with fallback models, confirmation before any write, tool pruning with retry, Langfuse tracing, WhatsApp client.
- **WhatsApp bot** and a Caddy router behind a Cloudflare Tunnel.
- **Operations**: autoheal, weekly backups (database, crontab and a git bundle), an encrypted `.env` copy in Cloudflare R2, and a `restore_from_r2.sh` script. Custom app commits are pinned in the Dockerfile for reproducible rebuilds.
- A knowledge base and system graph of the deployment.

## Stack
ERPNext/Frappe, Python, MCP, Docker Compose, MariaDB, Redis, Caddy, Cloudflare Tunnel, Langfuse.

TODO: add the main thing it saves staff each week.
$md$,
 NULL,
 ARRAY['ERPNext','MCP','AI Agents','Python','Docker','Automation'], 'draft', '2026-10-28T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'erp-mcp-agent-gateway');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Supermarket POS on ERPNext', 'supermarket-pos-erpnext',
 'A retail POS for a supermarket: barcode and scale support, supervisor PINs, product photos filled from open databases, nightly backups.',
$md$
## What I built
A supermarket point-of-sale layer on ERPNext, with a Arabic-first landing page that lists 119 features in 14 groups, every one audited against the running system.

## Highlights
- POS grid with **best sellers first**, supervisor PIN for price or discount changes, weighed-item barcodes and receipt templates.
- **Product Photos page** and a nightly job that fills images from Open Food Facts (with backoff on 429).
- Buy-X-get-Y, bulk price changes with preview, VAT-inclusive pricing, supplier ledger, Z-report.
- **Nightly backups** at 05:00 and a documented install, with a development override.
- Feature list, brochure prompt and a knowledge graph generated from the code.

## Stack
ERPNext/Frappe, Python, Docker Compose, MariaDB, Redis, Nginx.
$md$,
 NULL,
 ARRAY['ERPNext','POS','Python','Docker','Retail'], 'draft', '2026-10-31T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'supermarket-pos-erpnext');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Restaurant Ordering and Multi-Branch POS', 'restaurant-ordering-multi-branch-pos',
 'A website with online ordering and table bookings, plus an offline-first POS hub for head office and branch tills.',
$md$
## What I built
- **Ordering website** with combos, a map picker for delivery, phone-number-required orders and an order-status tracker.
- **API and staff dashboard** with customer records and last-contact tracking.
- **POS on ERPNext** with a multi-branch offline hub, live orders and table bookings (confirm, seated, no-show, cancel), one-tap raw receipt printing, cash drawer logging and a shift X report.
- Menu prices on the website sync to the till every 10 minutes.

## Stack
Node/Python services, ERPNext, Nginx, Docker Compose, Cloudflare Tunnel, RawBT printing.
$md$,
 NULL,
 ARRAY['ERPNext','POS','Offline-first','Docker','Restaurant'], 'draft', '2026-11-04T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'restaurant-ordering-multi-branch-pos');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Content Automation with Human Approval', 'content-automation-human-approval',
 'Scheduled content pipelines for a student community and a company: generation, a reviewer model, Telegram previews with veto, and scheduled posting.',
$md$
## What it does
Several pipelines produce and schedule posts and short videos, each with a person kept in charge:
- A topic bank and calendar generator (for example 90 posts over 30 days).
- LLM cascades across models and API keys, with a second model reviewing against ground truth.
- **Telegram control panel**: previews with Veto and Pause, commands such as `/schedule` and `/status`, and failure-only alerts.
- Remotion-rendered reels and cards with an icon library and a text-matched chooser.
- LinkedIn through the official API, plus a blog that mirrors every posted item.
- A doctor self-check and a runbook, with cron and `flock` keeping each job safe.

## Stack
Python, Remotion, ffmpeg, Telegram Bot API, LinkedIn API, cron.

The AWS Student Builder Group's content system (`aws-cu`) is one of these pipelines: a 90-post awareness calendar, six slots a day, Telegram veto and LinkedIn posting.
$md$,
 NULL,
 ARRAY['Automation','Python','LLM','Telegram','Remotion'], 'draft', '2026-11-06T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'content-automation-human-approval');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Network Tracker with Captive Portal', 'network-tracker-captive-portal',
 'A gateway tool for my home network: DHCP, a captive portal, per-user bandwidth quotas, process traffic tracking and a log vault.',
$md$
## What it does
Runs on the LAN gateway server and combines several services: `dnsmasq` as the DHCP server, `tcpdump` to log traffic per device, `nethogs` to attribute bandwidth to Linux processes, and `iptables` to redirect unauthorised clients to a captive portal and enforce daily and monthly limits. Features include per-user device grouping, an 80% quota warning page, billing cycles that roll over on the 28th, a shared ISP bandwidth pool with over-allocation alerts, usage-based quota recommendations and a mobile-friendly admin dashboard.

## Engineering notes
Fixed MAC-case comparison bugs, a single-threaded web server and memory growth (with watchdogs), and changed DHCP leases from infinite or 2 minutes to 12 hours to stop roaming stalls.

## Stack
Python, SQLite, dnsmasq, tcpdump, nethogs, iptables, systemd.
$md$,
 'https://github.com/ghassanelgendy/nettrack',
 ARRAY['Networking','DHCP','Python','Homelab','Security'], 'draft', '2026-08-08T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'network-tracker-captive-portal');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Egyptian ID OCR', 'egyptian-id-ocr',
 'My extended fork of an open-source Egyptian ID OCR project: better preprocessing, a synthetic data generator, a trainable CRNN and a Streamlit tuning UI.',
$md$
## What it does
A fork of the open-source NASO7Y/OCR_Egyptian_ID project, which I extended. It extracts the name and the 14-digit ID number from card photos. Preprocessing (Sauvola, Otsu, CLAHE), Arabic right-to-left layout sorting, ID number parsing, Levenshtein name autocorrect, and recognition through a custom CRNN, EasyOCR or PaddleOCR (dual-Python setup). A Streamlit UI shows each preprocessing phase and lets you pick the recognition weights.

## Stack
Python, OpenCV, EasyOCR, PaddleOCR, PyTorch, Streamlit.
$md$,
 'https://github.com/ghassanelgendy/egyptian-id-ocr',
 ARRAY['OCR','Python','Computer Vision','Arabic','Machine Learning'], 'draft', '2026-08-01T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'egyptian-id-ocr');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Government Tender Radar', 'tender-radar',
 'A procurement dashboard that ingests public tenders weekly into Postgres and alerts on deadlines.',
$md$
## What it does
Ingests public tenders (254 in the first run, from NUCA and World Bank) filtered for tech and CCTV, stores them in Neon Postgres and shows them in a Next.js dashboard with deadline alerts. A GitHub Actions workflow runs the ingestion weekly. Deployed on Vercel.

## Stack
Next.js 15, TypeScript, Python, Neon Postgres, pnpm monorepo, GitHub Actions, Vercel.
$md$,
 NULL,
 ARRAY['Next.js','Python','PostgreSQL','Vercel','Automation'], 'draft', '2026-11-09T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'tender-radar');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Sakina', 'sakina',
 'A calm audio and remembrance web app with a 339-track catalogue and a zero-backend recommender.',
$md$
## What it does
A React single-page app with one audio player for Quran and religious podcasts, favourites, topic following, resume playback, mobile azkar views and client-side recommendations by time of day and affinity. The catalogue lazy-loads, routes are code-split, and there is no analytics.

## Stack
React, Vercel, a static catalogue, `llms.txt` for agent-readiness.
$md$,
 'https://github.com/ghassanelgendy/sakina',
 ARRAY['React','Vercel','Audio','Privacy','Frontend'], 'draft', '2026-11-04T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'sakina');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Home Automation: ESP32, MQTT and Local Voice', 'home-automation-esp32-mqtt-voice',
 'Home Assistant with ESP32 controllers, an MQTT power agent and a local Wyoming voice assistant.',
$md$
## What it does
Home Assistant (21 integrations, 24 automations), Homebridge, Mosquitto and a local Wyoming voice stack (Whisper, Piper, openWakeWord). An ESP32 transmits IR codes to an air conditioner and an LED strip and drives a 4-channel relay board through a level shifter, bridged into Apple HomeKit by Homebridge. with a self-healing Wi-Fi watchdog and a wired USB fallback. A Python MQTT agent powers my laptop off or restarts it, and a camera audio detector listens for claps.

## Stack
ESP32 (ESPHome and Arduino), MQTT, Home Assistant, Python, systemd, Docker.
$md$,
 'https://github.com/ghassanelgendy/esp32-homekit',
 ARRAY['IoT','ESP32','MQTT','Home Assistant','Homelab'], 'draft', '2026-10-07T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'home-automation-esp32-mqtt-voice');
