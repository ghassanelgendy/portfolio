-- Migration: Projects from public GitHub repos, plus n8n and client automation work (drafts)
-- Facts come from the repos' READMEs and from what you told me. TODO markers need your details.

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'DevLaunch: a Lite Internal Developer Platform', 'devlaunch-internal-developer-platform',
 'Deploy a containerised app to AWS EKS from one YAML file: validation, build, ECR, Helm values and GitOps rollout.',
$md$
## The idea
Kubernetes delivery asks developers to know Docker, manifests, CI/CD, Helm, ingress, monitoring and rollback. DevLaunch gives them one path: **config, validate, build, push to ECR, generate Helm values, Flux deploys to EKS, ingress, monitoring and rollback.**

## What's in the MVP
- Developer-facing YAML app config and a Python validation CLI
- Docker image build and a GitLab CI/CD pipeline
- Push to Amazon ECR and Helm values generation
- **Flux CD** GitOps deployment to EKS, with ingress and health checks
- Prometheus and Grafana integration
- Rollback workflow and docs

## Stack
AWS EKS, ECR, Terraform, Helm, Flux CD, GitLab CI, Python, Prometheus, Grafana.
$md$,
 'https://github.com/ghassanelgendy/dev-launch',
 ARRAY['AWS','Kubernetes','EKS','Terraform','GitOps','Platform Engineering'], 'draft', '2026-05-12T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'devlaunch-internal-developer-platform');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Windows App Isolation Toolkit', 'windows-app-isolation',
 'PowerShell toolkit that audits what an installer changes, diffs the system and firewalls the result.',
$md$
## The threat model
Installers for untrusted or telemetry-heavy software can tamper with Defender exclusions, add stealth firewall rules, drop executables into `%TEMP%` and `%APPDATA%`, abuse LOLBins such as `mshta`, `certutil` and `bitsadmin`, and register services, tasks and autoruns.

## What it does
- **Cuts the WAN during installation** by discovering the default-route adapters, without touching loopback or VPN tunnels.
- **Differential snapshots** before and after: processes, services, scheduled tasks, registry autoruns, firewall rules and Defender exclusions.
- **Automatic remediation** of new exclusions and installer-created firewall exceptions.
- **Bidirectional block rules** across all profiles for every discovered component, plus outbound blocks for LOLBins.
- A network hardening script: default inbound block, LLMNR and NetBIOS off, SMB hardened, OpenSSH locked down.
- Works on Windows 10, 11 and Server, and self-elevates through UAC.

## Stack
PowerShell, Windows Defender Firewall, Windows networking.
$md$,
 'https://github.com/ghassanelgendy/windows-app-isolation',
 ARRAY['PowerShell','Windows','Security','Firewall','Forensics'], 'draft', '2026-10-23T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'windows-app-isolation');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Swift Entry: Face-Recognition Attendance on AWS', 'swift-entry-attendance-aws',
 'A touchless attendance system with face detection and recognition, deployed on EKS with RDS and S3.',
$md$
## What it does
Students clock in with an explicit action after their face is verified (YuNet detection, SFace recognition), and see their attendance history in a portal. The schema is created automatically at startup.

## Architecture
FastAPI backend on Python 3.11, vanilla JS front end, PostgreSQL on **RDS** (students, embeddings, logs), enrolled face images in **S3**, compute on **EKS**, OpenCV and ONNX runtime for the ML. LocalStack can stand in for AWS locally.

## Stack
Python, FastAPI, OpenCV, ONNX, AWS EKS, RDS, S3, Docker.
$md$,
 'https://github.com/ghassanelgendy/swift-entry',
 ARRAY['AWS','EKS','FastAPI','Computer Vision','Python'], 'draft', '2026-05-12T14:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'swift-entry-attendance-aws');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'AWS Academy Challenge Labs in Terraform', 'aws-academy-labs-terraform',
 'The Architecting on AWS challenge labs reimplemented as reusable Terraform modules.',
$md$
## What it is
A self-study repo that rebuilds the AWS Academy Architecting challenge labs (VPC, S3, EC2, databases, custom VPC and networking) as Terraform configurations with shared modules. It is not affiliated with AWS, and it contains only my own implementations, not the course content.

## Stack
Terraform, AWS (VPC, S3, EC2, RDS, DynamoDB).
$md$,
 'https://github.com/ghassanelgendy/aws-academy-cafe',
 ARRAY['AWS','Terraform','IaC','Learning'], 'draft', '2025-09-15T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'aws-academy-labs-terraform');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Al-Bahith: Biography Research Platform', 'al-bahith',
 'Indexes historical biography documents, extracts teachers, students and relatives, and draws an interactive relationship graph.',
$md$
## What it does
Reads Word (`.docx`) research files without modifying them, extracts names, nicknames and death dates, finds teachers, students, narrators and family relations, and builds an SQLite relationship database with a searchable Arabic interface (Cairo and Amiri fonts, sort by death date or alphabetically).

## Delivery
Ships as a standalone `.exe`: GitHub Actions builds it with PyInstaller on every push or release tag and attaches it to the release.

## Stack
Python, SQLite, PyInstaller, GitHub Actions, Arabic NLP-style parsing.
$md$,
 'https://github.com/ghassanelgendy/al-bahith',
 ARRAY['Python','Arabic','SQLite','GitHub Actions','Research Tools'], 'draft', '2026-08-09T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'al-bahith');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'SlideStitch: PowerPoint to Video', 'slidestitch',
 'Turns a PPTX and a list of timestamps into a video walkthrough with gap handling and export controls.',
$md$
## What it does
Exports slides through PowerPoint automation, builds clips timed to your audio cues, inserts black screens for gaps, and exports at the resolution, frame rate and H.264 preset you choose, from a Gradio interface.

## Stack
Python, Gradio, MoviePy, pywin32 (PowerPoint COM).
$md$,
 'https://github.com/ghassanelgendy/slidestitch',
 ARRAY['Python','Automation','Video','Gradio'], 'draft', '2026-07-27T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'slidestitch');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'pharmOS: Pharmacy Management System', 'pharmos',
 'Point of sale, inventory, prescriptions and supplier orders for a pharmacy.',
$md$
## What it does
A responsive pharmacy system covering POS transactions, inventory tracking, prescription processing and supplier orders. An Express API talks to MongoDB, which runs in Docker with a persistent volume.

## Stack
TypeScript, Node.js, Express, MongoDB, Docker Compose.
$md$,
 'https://github.com/ghassanelgendy/pharmOS',
 ARRAY['TypeScript','Node.js','MongoDB','Docker','POS'], 'draft', '2026-07-03T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'pharmos');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Self-hosted n8n on Oracle Cloud Always Free', 'n8n-oracle-cloud-always-free',
 'Workflow automation running for free on an Oracle Cloud Ampere instance, joined to my Tailscale network.',
$md$
## What it is
An n8n instance on Oracle Cloud's Always Free tier, used for business automations. It sits on my Tailscale network as a tagged node, is reachable through a Cloudflare Tunnel, and its encryption keys are backed up.

## The hard part
Getting an Always Free Ampere (ARM) instance was a fight: capacity in the region was often unavailable, so provisioning failed until it finally worked. See the blog post.

TODO: list the workflows (lead alerts, notifications, reports), the triggers and webhooks they use, and the integrations.

## Stack
n8n, Oracle Cloud (Ampere A1), Docker, Cloudflare Tunnel, Tailscale.
$md$,
 NULL,
 ARRAY['n8n','Automation','Oracle Cloud','Webhooks','Self-hosting'], 'draft', '2026-11-09T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'n8n-oracle-cloud-always-free');

INSERT INTO projects (title, slug, summary, description_md, code_url, tags, status, published_at)
SELECT 'Lead Capture, GA4 and WhatsApp Campaigns for Client Sites', 'lead-capture-ga4-whatsapp-campaigns',
 'Launch sites with analytics, lead forms that alert the owner instantly, and an opt-in WhatsApp campaign system built on OpenWA.',
$md$
## What I built for small-business clients
- **Launch sites** (an e-commerce brand and a services business) with custom domains, SEO, sitemap, robots, a share image and a 404 page.
- **Lead capture**: a form that stores the lead in Supabase and notifies the owner on WhatsApp within seconds, with a standalone `/form` page for an Instagram bio link. Alerts are delivered through an agent service reachable via a Cloudflare Tunnel.
- **GA4 and Search Console** set up, with the domain verified and conversions tracked.
- **Opt-in WhatsApp campaigns on OpenWA**: audience limited to customers who ordered, wrote in or opted in; an opt-in ask for imported contacts; slow pacing, a daily send cap with a ramp-up, an opt-out tripwire, and a lock that prevents duplicate sends.
- A script that validates and converts customer spreadsheets into clean CSVs.

## Stack
Next.js and static sites, Supabase, Web3Forms, OpenWA, WhatsApp, Google Analytics 4, Cloudflare Tunnel.
$md$,
 NULL,
 ARRAY['Automation','WhatsApp','GA4','Supabase','Marketing Tech'], 'draft', '2026-11-05T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE slug = 'lead-capture-ga4-whatsapp-campaigns');
