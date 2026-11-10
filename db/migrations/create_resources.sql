-- Migration: Create resources (Toolbox) table
-- Description: Curated tools and resources shown on /toolbox. Idempotent.

create table if not exists resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  description text,
  kind text not null default 'tool', -- tool | resource | course | article | repo
  tags text[] default '{}',
  status status_state not null default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create unique index if not exists resources_url_key on resources (url);

alter table resources enable row level security;

drop policy if exists "Public read published resources" on resources;
create policy "Public read published resources" on resources for select using (status = 'published');

drop policy if exists "Admin all resources" on resources;
create policy "Admin all resources" on resources for all using (
  auth.role() = 'authenticated' and exists (select 1 from users u where u.id = auth.uid() and u.role = 'admin')
);

-- Starter entries: tools that are actually used in the homelab / projects.
-- Edit or delete in /admin/resources.
insert into resources (title, url, description, kind, tags, status) values
 ('Tailscale', 'https://tailscale.com', 'Mesh VPN that links my laptop, the Batcave server, a Windows PC and my phone without opening router ports.', 'tool', array['Networking','Homelab','VPN'], 'published'),
 ('Cloudflare Tunnel', 'https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/', 'Outbound-only tunnel for exposing a home service without port forwarding.', 'tool', array['Networking','Security','Homelab'], 'published'),
 ('LocalStack', 'https://localstack.cloud', 'Local AWS emulation. I use it with IAM enforcement to test cloud code and agents safely.', 'tool', array['AWS','Testing','DevOps'], 'published'),
 ('ESPHome', 'https://esphome.io', 'Configure ESP32 boards with YAML and plug them straight into Home Assistant.', 'tool', array['IoT','Homelab'], 'published'),
 ('Home Assistant', 'https://www.home-assistant.io', 'Open-source home automation hub that runs my room relays.', 'tool', array['IoT','Homelab'], 'published'),
 ('RustDesk', 'https://rustdesk.com', 'Open-source remote desktop that you can self-host.', 'tool', array['Homelab','Remote Access'], 'published'),
 ('SearXNG', 'https://github.com/searxng/searxng', 'Self-hosted metasearch engine. Useful when you need search with no tracking.', 'tool', array['Privacy','Homelab'], 'published'),
 ('Terraform', 'https://developer.hashicorp.com/terraform', 'Infrastructure as code for AWS and everything else.', 'tool', array['AWS','IaC','DevOps'], 'published'),
 ('Langfuse', 'https://langfuse.com', 'Open-source tracing and observability for LLM apps. Self-hosted on the Batcave to see what agents actually did.', 'tool', array['AI Agents','Observability','Homelab'], 'published'),
 ('Caddy', 'https://caddyserver.com', 'Web server and reverse proxy with automatic HTTPS. Routes traffic to the containers behind my tunnels.', 'tool', array['Networking','Homelab'], 'published'),
 ('ERPNext', 'https://erpnext.com', 'Open-source ERP on the Frappe framework. I run several stacks in Docker.', 'tool', array['ERP','Docker','Homelab'], 'published'),
 ('autoheal', 'https://github.com/willfarrell/docker-autoheal', 'Restarts Docker containers that fail their health checks. Cheap resilience for a busy homelab.', 'tool', array['Docker','Reliability','Homelab'], 'published'),
 ('n8n', 'https://n8n.io', 'Workflow automation I self-host on Oracle Cloud Always Free for business automations and alerts.', 'tool', array['Automation','Self-hosting','Webhooks'], 'published'),
 ('Oracle Cloud Always Free', 'https://www.oracle.com/cloud/free/', 'Free ARM (Ampere) and AMD instances. Capacity is the catch; see my post on getting one.', 'resource', array['Cloud','Homelab'], 'published'),
 ('OpenWA', 'https://github.com/open-wa/wa-automate-nodejs', 'WhatsApp automation library I use for client notifications and consent-first campaigns.', 'tool', array['Automation','WhatsApp'], 'published'),
 ('Model Context Protocol', 'https://modelcontextprotocol.io', 'The open standard for connecting AI assistants to tools and data. I run an MCP server for my ERP.', 'resource', array['MCP','AI Agents'], 'published'),
 ('Remotion', 'https://www.remotion.dev', 'Programmatic video in React. Behind my automated reels and explainer videos.', 'tool', array['Video','Automation','React'], 'published'),
 ('Herdr', 'https://github.com/herdrdev/herdr', 'Terminal runtime for coding agents. I run it alongside Claude Code, which reports its state to Herdr through a hook.', 'tool', array['AI Agents','Developer Tools','Terminal'], 'published')
on conflict (url) do nothing;
