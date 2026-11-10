-- One-shot bundle: paste into Supabase Dashboard > SQL Editor > Run. Safe to run more than once.
-- 1) hide two items  2) real Oracle/n8n post + project (from your own sessions)  3) publish project drafts

-- 1) Hide (not delete) so you can bring them back by setting status = 'published'.
update badges set status = 'draft' where name ilike 'AWS Academy - Cloud Foundations%';
update certs  set status = 'draft' where name = 'Frontend Development';

-- 2a) MCP project: drop the leftover TODO line (the entry reads fine without it).
update projects
   set description_md = regexp_replace(description_md, E'\n*TODO:[^\n]*', '', 'g')
 where slug = 'erp-mcp-agent-gateway';

-- 2b) n8n project, rewritten with the real details.
update projects set
  title = 'n8n on Oracle Cloud Always Free',
  summary = 'A self-hosted n8n instance on a free Oracle Cloud VM, behind a Cloudflare Tunnel and locked down with Tailscale ACLs, with daily backups to a private GitHub repo.',
  tags = array['n8n','Automation','Oracle Cloud','Cloudflare','Tailscale','Self-hosting'],
  description_md = $md$
## What it is
My business automations run on n8n, hosted on Oracle Cloud's Always Free tier so they don't depend on my home server being on. It lives at its own subdomain behind a Cloudflare Tunnel, so the VM has no public ports.

## How it's set up
- **The VM:** an Always Free micro instance (1/8 of a core, 1 GB RAM) in my Abu Dhabi home region. n8n runs in Docker with `--restart unless-stopped`, so a reboot or a dropped SSH session doesn't take it down.
- **Ingress:** a second Cloudflare Tunnel on the VM publishes n8n. Nothing else is exposed.
- **Network security:** the VM joins my Tailscale network as a **tagged device**, with an ACL that limits what it can reach. A compromised free VM must not become a way into the rest of my network.
- **Backups:** workflows, agents and credentials are backed up **daily** to a private GitHub repo, so I can rebuild the whole instance from scratch.

## The hard part
I wanted an Ampere A1 (up to 4 cores and 24 GB for free), but my region had none. A background retry loop keeps trying, and the story is in the blog post "Oracle's Always Free Ampere doesn't exist in my region".

## Stack
n8n, Oracle Cloud (Always Free), Docker, Cloudflare Tunnel, Tailscale (ACLs), GitHub.
$md$
where slug = 'n8n-oracle-cloud-always-free';

-- 2c) The Oracle post, with the real story.
update blog_posts set
 title = 'Oracle''s Always Free Ampere doesn''t exist in my region, so n8n runs on a 1/8-core VM',
 summary = 'Out of host capacity in Abu Dhabi, a retry loop that keeps knocking, and what an Always Free micro instance actually feels like with 90% CPU steal.',
 tags = array['Oracle Cloud','n8n','Tailscale','Cloudflare','Self-hosting'],
 content_md = $md$
I wanted somewhere to run my automations that doesn't depend on my home server being switched on. Oracle Cloud's **Always Free** tier looked perfect: a free Ampere A1 Arm instance with up to 4 cores and 24 GB of RAM, enough for n8n and then some.

My free trial credits were already used up, but Always Free doesn't expire. So I tried to create the instance.

## The wall
Two different errors, easy to confuse:

1. `TooManyRequests`: a brief throttle. Wait and try again.
2. **`Out of host capacity`**: this is the real one. Oracle simply had no free Arm servers in my home region, **Abu Dhabi**. It's not a rate limit and it's not my account.

You can't change a home region after the fact, so "try another region" really means creating a new account. I didn't want to do that.

## The tempting way out
Upgrading to Pay As You Go makes A1 capacity much easier to get, and you stay at $0 as long as you only create Always Free shapes. I have a card and I still said no. I'd rather stay strictly free.

## What I did instead
- **A retry loop.** A small background script on the Batcave keeps asking Oracle for an A1 every few minutes, logs each attempt, and stops by itself (writing `CREATED` to a file) the moment one succeeds.
- **n8n on the other free shape,** the AMD micro: **1/8 of a core and 1 GB of RAM**. It was slow in a way that surprised me, so I measured it: **CPU steal of 86 to 90%**. The hypervisor was withholding about nine tenths of even that tiny slice. Even unpacking the n8n image on 1 GB of RAM took longer than 90 seconds.
- **Cloudflare Tunnel** in front of n8n, run detached with `--restart unless-stopped`, because a plain `docker run` inside an SSH session dies when you disconnect.

## Not exposing my network
A free VM on the internet that's also on my Tailscale network is a way into everything else if it's ever compromised, and I said so plainly: this is critical. So the VM is a **tagged Tailscale device** with explicit ACL rules limiting what it can reach, and I SSH in over the Tailscale address rather than a public one.

## Not losing the work
Workflows, agents and credentials are backed up **daily** from the VM to a **private** GitHub repo. If the instance disappears, I can rebuild it from the repo.

## Where it stands
As of today, 10 November, there's still no Ampere. n8n runs on the micro and the retry loop keeps knocking. The next limit I hit was n8n's AI assistant, which needs a separate code-sandbox service that a 1 GB VM can't host, so I'm planning to run that part on the Batcave.

I'll update this post if an Ampere ever shows up.
$md$
where slug = 'oracle-always-free-ampere-n8n' and review = 'pending';

-- 3) Publish the project drafts that are ready (the n8n one included now that it has real content).
update projects set status = 'published'
 where status = 'draft' and description_md not like '%TODO%';
