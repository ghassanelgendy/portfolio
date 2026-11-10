-- Migration: Posts from work, GitHub repos and what you told me (drafts)
-- TODO markers need details only you know (especially the Oracle Ampere story).

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Getting an Always Free Ampere instance on Oracle Cloud, and running n8n on it', 'oracle-always-free-ampere-n8n',
 'Capacity errors, retries, and finally a free ARM server running my automations.',
$md$
## Why
I wanted a place to run business automations that does not depend on my home connection. Oracle Cloud's Always Free tier offers Ampere A1 (ARM) instances at no cost, which is enough for n8n.

## The problem
Creating the instance did not simply work. Free ARM capacity in a region is limited, so provisioning often fails with an "out of host capacity" type of error, and you can retry for a long time.

TODO: write what you actually did: which region and shape, how many attempts or days, whether you used a retry script or the OCI CLI, what finally worked, and any account or billing steps.

## After it worked
- n8n runs in Docker and joins my Tailscale network as a tagged node.
- It is exposed through a Cloudflare Tunnel, so no ports are open on the instance.
- Its encryption keys and tunnel tokens are backed up, because without the n8n encryption key you cannot restore your saved credentials.

## Lesson
Free tiers cost time instead of money. Automate the retries, write down what finally worked, and back up the keys before you rely on it.
$md$,
 ARRAY['Oracle Cloud','n8n','Automation','Self-hosting','Troubleshooting'], 'draft', '2026-11-09T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'oracle-always-free-ampere-n8n');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Lead capture that alerts the owner in seconds', 'lead-capture-form-whatsapp-alert',
 'A form, a database, a WhatsApp alert and a tunnel: the plumbing behind "you have a new lead".',
$md$
## The goal
For a small business, a lead is only valuable if someone replies quickly. The goal: the owner knows within seconds that a form was submitted.

## The flow (Nov 2026)
1. A form on the site (and a standalone `/form` page for an Instagram bio link) saves the lead to **Supabase**.
2. The same submission triggers a **WhatsApp notification** to the owner.
3. On the home server, alerts are delivered by an agent service (`hermes send`) through a **Cloudflare Tunnel receiver**, which replaced OpenClaw as the alert gateway.
4. A simple static-site variant uses **Web3Forms** and a WhatsApp link, with Search Console verification.

## Details that mattered
- The `/form` page reuses the same endpoint and notification as the home form, so there is one code path to test.
- In-app browsers (Instagram) need stable button sizes and no default blue links.

## Lesson
Make the alert the most reliable part of the system. A silent failure here costs real customers.
$md$,
 ARRAY['Automation','Supabase','WhatsApp','Cloudflare','Lead Generation'], 'draft', '2026-11-08T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'lead-capture-form-whatsapp-alert');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Setting up GA4 and Search Console for a launch site, and why I removed it from another', 'ga4-search-console-launch-checklist',
 'A launch checklist for a small site, and a counter-example where privacy won.',
$md$
## The launch checklist (Oct to Nov 2026)
For a new e-commerce site I did, in order: custom domain with a CNAME, a share image, `robots.txt`, a sitemap and a 404 page, a contact form with a WhatsApp link, **Google Search Console verification**, and a **GA4 tag** (`gtag.js`) for traffic and conversions.

## The counter-example
For a personal audio app I first added Google Analytics 4 through an MCP server, then **removed GA4 completely** two days later. That app is about private worship; no analytics is a feature. I kept performance work and agent-readiness instead (`llms.txt`, clear headings).

## Lesson
Analytics is a decision, not a default. Ask who benefits from the data, and who pays for collecting it.
$md$,
 ARRAY['GA4','SEO','Analytics','Privacy','Web'], 'draft', '2026-11-02T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'ga4-search-console-launch-checklist');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Consent-first WhatsApp campaigns on OpenWA: pacing, ramp-ups and an opt-out tripwire', 'consent-first-whatsapp-campaigns-openwa',
 'Sending messages at scale responsibly, and the duplicate-send bug I fixed.',
$md$
## The rule
Only message people who have a relationship with the business: customers who **ordered, wrote in or opted in**. Imported contacts get a single opt-in question first.

## The design (Nov 2026)
- **Slow pacing**: 45 to 120 seconds between messages and a daily cap, with a **daily ramp-up** (starting at 10 and adding 5 a day).
- An **opt-out tripwire** that stops the campaign if people ask to be removed.
- **Several wordings per message**, one chosen per customer, so recipients do not all receive identical text.
- A per-campaign switch for the opt-in ask, and a limit on direct sends.
- **Language detection** for contact names (Latin or Arabic script) to pick the right greeting.
- A staff dashboard showing each customer's "saved date" and "last in touch".

## The bug
Two overlapping scheduler ticks sent the same message twice. I fixed it with a lock so a new tick cannot start while one is running.

## Lesson
Messaging at scale is a trust problem first and an engineering problem second. Build the limits and the opt-out in before the send button.
$md$,
 ARRAY['WhatsApp','OpenWA','Automation','Ethics','Node.js'], 'draft', '2026-11-05T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'consent-first-whatsapp-campaigns-openwa');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'DevLaunch: designing a lite internal developer platform on EKS', 'devlaunch-lite-internal-developer-platform',
 'One YAML file in, a monitored Kubernetes deployment out. The design choices behind it.',
$md$
## The problem
Shipping to Kubernetes asks application developers to understand Docker, manifests, CI, Helm, ingress, monitoring and rollback.

## The flow
**Config, validate, build, push to ECR, generate Helm values, Flux deploys to EKS, ingress and monitoring, rollback.**

## Design choices
- **A small YAML contract** is the only thing developers write. A Python CLI validates it and fails early, with readable messages.
- **GitOps with Flux**: the pipeline commits generated Helm values, and the cluster pulls them. Git is the audit trail and the rollback mechanism.
- **Prometheus and Grafana** ship with the platform, so every app gets metrics without asking.
- **Scope discipline**: the MVP excludes a web UI, multi-cloud, RBAC dashboards, service mesh and SSO.

## Lesson
A platform's job is to make the safe path the easy path. Keep the contract small and automate the rest.
$md$,
 ARRAY['AWS','Kubernetes','EKS','GitOps','Platform Engineering'], 'draft', '2026-05-12T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'devlaunch-lite-internal-developer-platform');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Auditing what an installer really does: a Windows isolation toolkit', 'windows-installer-audit-isolation-toolkit',
 'Cut the network, snapshot the system, run the installer, diff, remediate and firewall.',
$md$
## The idea
Some installers do more than install: they exclude paths from Defender, add firewall rules, drop files in user-writable folders, abuse built-in binaries (LOLBins) to phone home, and register autoruns.

## The method
1. **Cut the WAN** during install by finding the default-route adapters, leaving loopback and VPN alone.
2. **Snapshot** processes, services, scheduled tasks, registry autoruns, firewall rules and Defender exclusions.
3. Run the installer, then **snapshot again and diff**.
4. **Remediate**: remove new Defender exclusions and installer-created firewall exceptions.
5. **Contain**: bidirectional block rules for every discovered component, and outbound blocks for LOLBins such as `mshta`, `certutil` and `bitsadmin`.

## What it taught me
Persistence is usually boring: a Run key, a scheduled task, a service. A before-and-after diff finds it faster than any signature.

Use only on software you are allowed to test, on machines you own.
$md$,
 ARRAY['PowerShell','Windows','Security','Forensics','Firewall'], 'draft', '2026-10-23T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'windows-installer-audit-isolation-toolkit');
