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

-- 4) Posts rewritten / added from your own server sessions (no names, no secrets).

-- 4a) The content pipeline: real story, and corrected (LinkedIn is a manual handoff, not an API post).
update blog_posts set
 title = 'I told my AI: you won''t be here in a year, so build something that runs without us',
 summary = 'Automating a year of Instagram and LinkedIn content for a brand-new student community, with Telegram as the control room and a human veto on every post.',
 category = 'Automation',
 tags = array['Automation','Telegram','LLM','Remotion','AWS Student Builder Group'],
 content_md = $md$
The AWS Student Builder Group at Cairo University is new, so nobody knows who we are. The first job isn't clever content, it's **awareness**: who we are, and what a student builder group even is. I wanted a month of that, then a year of steady posting, without me writing every caption.

My brief to the AI was blunt: three posts a day, a mix of Arabic and English (roughly two Arabic to four English), Egyptian Arabic and not textbook Arabic, with the creatives varied. And then the line that shaped the whole design:

> "You will not be here after one year. It should work without me or you."

## What it is
A pipeline on my homelab that plans a content calendar, writes the posts, renders the creatives, and publishes. **Telegram is the control room.** Every post arrives as a preview with **Veto** and **Pause** buttons before it goes out. It started on WhatsApp, and I switched everything over to Telegram as the main channel.

## What went wrong (a lot)
- **Every creative looked the same.** My message was roughly "why is it all the same creative? no vertical, no stories, no other styles?" So it grew into portrait posts, stories, voiced reels and silent motion-graphics reels (built with Remotion), with templates rotating.
- **The Arabic looked bad.** The font was ugly and not aligned right-to-left. I had it switched to a better Arabic font for the posts and reels.
- **The tone was wrong.** One phrase ("beginner like you") sounded condescending, and there was no introduction to who we are. I deleted everything already posted and we restarted, with a proper "who we are, what is SBG" intro first.
- **LinkedIn never worked through the official API.** I created a developer app and set up sign-in, and LinkedIn answered that the API product *must be the only product on the application*. A brand-new app got the same answer. So LinkedIn is a **manual handoff**: each week the bot sends me the caption, the creative and the link on Telegram, and I post it. Not elegant, but honest.
- **Instagram posting runs through a browser,** and browsers break: `Pipeline alert: Post c005 failed (try 1/3): Create button not found`. It retries three times and tells me.
- **Writing the scripts was slow,** over ten minutes on a rate-limited model, so the reels are produced overnight, not at posting time.

## How it keeps running without me
A bank of topics and a generator that never runs dry, a calendar built in small resumable steps, a second model that reviews each post, a circuit breaker for busy models, a self-check command, and a runbook written for someone who isn't me.

The part I'd repeat: automate the production, never the responsibility. A person can still say no.
$md$
where slug = 'content-pipeline-human-veto-telegram' and review = 'pending';

-- 4b) Project text: LinkedIn is a manual handoff.
update projects set
 description_md = replace(description_md, 'LinkedIn through the official API, plus a blog that mirrors every posted item.', 'A weekly LinkedIn batch sent to me on Telegram to post by hand (the official LinkedIn API was not available), plus a blog that mirrors every posted item.')
 where slug = 'content-automation-human-approval';

-- 4c) New: ERPNext "no employees" and stock that did not move.
insert into blog_posts (title, slug, summary, content_md, category, tags, status, published_at)
select 'ERPNext said I had no employees, and my stock didn''t move', 'erpnext-no-employees-stock-did-not-move',
 'Two puzzles on the same day: an empty Employee list for people who definitely work here, and an item that stayed in stock after I sold it.',
$md$
Two things in my self-hosted ERPNext confused me on the same morning. Both turned out to be "ERPNext is right, I misunderstood".

## "There are no employees"
I opened the Employee list and it was empty. My teammates and I all have accounts, so how?

Because **a User is not an Employee.** Users are login accounts. Employees are HR records, a separate doctype that I had never created. Nobody had asked ERPNext for them because nothing required them yet.

Creating them was easy; two details weren't:

1. **Numbering.** Employees take the next number in the naming series (`HR-EMP-00001` and so on). Pick the scheme you want *before* creating them, because IDs are painful to change later.
2. **Stale permissions.** One earlier record had been deleted, and my new employee reused its ID (`HR-EMP-00004`). Leftover **User Permissions** pointed at that ID, so one teammate was now restricted to seeing only *my* record, not their own, and the restrictions hid the new records from everyone else. I listed the permissions read-only first, so the delete could name exact records instead of guessing.

I asked before touching anything, because the books were already live and I didn't want to break the ledger.

## "I sold it, but it's still in the Stock Bin"
I created a Sales Invoice for an item and its stock level didn't change.

An invoice records the *sale*. It only moves stock if **Update Stock** is ticked on the invoice. Otherwise stock moves through a **Delivery Note**, which posts the Stock Ledger entry. And the warning that matters:

> Don't do both, or the item goes out twice and stock goes negative.

The invoice already existed, so the right fix was to create the Delivery Note, not to retick Update Stock.

## What I took from it
When ERPNext "doesn't show" something, it's usually a separate document type with its own rules. Read what record the screen is actually looking at before you start fixing things.
$md$,
 'Apps & engineering', array['ERPNext','ERP','Troubleshooting','Accounting'], 'draft', '2026-11-10T12:00:00+03:00'
where not exists (select 1 from blog_posts where slug = 'erpnext-no-employees-stock-did-not-move');

-- 4d) New: mobile polish, honestly.
insert into blog_posts (title, slug, summary, content_md, category, tags, status, published_at)
select 'I fixed it in the browser inspector. It''s still broken on my iPhone.', 'erpnext-mobile-fix-works-in-inspector-not-iphone',
 'Polishing a self-hosted ERPNext for phones: a blank Quotation page, icons that turned into hammers, and why a patch has to be copied into three containers.',
$md$
My team uses our ERPNext from phones, so mobile matters. A couple of weeks of polish taught me more about ERPNext's front end than I wanted.

## The blank space
On mobile, the Quotation page started with the currency and price list, and then a big empty black space where the items should have been. I sent a screenshot over WhatsApp. The fix I got was a guess: two CSS rules were hitting the form's own sidebar (`.layout-side-section`).

I applied it. In the **browser's mobile inspector it worked. On my actual iPhone it didn't.** I committed it anyway and noted the honest status: fixed on desktop emulation, not confirmed on the device. The iOS-only differences kept coming (a gap above the web app when saved to the home screen, and buttons overflowing off the edge), and at some point I decided I'd live with it.

## "Why does my change not show up?"
The corrected file was right, but the page still served the broken one. In my Docker setup, each container serves **its own copy** of the built assets. The frontend, the queue worker and the scheduler each had one, so a fix has to be copied into all of them, then verified from a fresh page load with the console open.

## Separately, the theme
The home page icons all turned into hammers, and so did the sidebar. In dark mode the text was gray on gray. The Servixa logo in the corner opened *All Apps* instead of my custom home page, which has my own icons and buttons.

## The upgrade I didn't do live
I'd asked for an ERPNext update too. It wasn't done on the live system, and that was the right call: the patches I'd layered on had gone stale. One install step errored because of a dependency flag (`--resolve-deps`), and a patch to `document.py` no longer applied because upstream changed that attachment-copy code in v16.52. Both are Dockerfile fixes.

## What I'd tell myself
A fix that works in a browser emulator is a hypothesis until it works on the device. Say so in the commit message.

TODO: what did the blank space actually turn out to be (if you ever found out), and what did the hammers turn out to be?
$md$,
 'Apps & engineering', array['ERPNext','Frappe','CSS','iOS','Docker'], 'draft', '2026-11-10T13:00:00+03:00'
where not exists (select 1 from blog_posts where slug = 'erpnext-mobile-fix-works-in-inspector-not-iphone');

-- 4e) New: an MCP server that reads analytics.
insert into blog_posts (title, slug, summary, content_md, category, tags, status, published_at)
select 'An MCP server that reads analytics can''t install analytics', 'google-analytics-mcp-cant-install-analytics',
 'I asked an AI to wire Google Analytics into my company site through an MCP server. What the server can and can''t do, and the one-line bug behind "tag not detected".',
$md$
I wanted Google Analytics 4 on the Servixa site, and I wanted my AI assistant to do it through Google's own **Google Analytics MCP server**. I installed it, created the credentials JSON, and asked it to integrate analytics deeply.

It couldn't. My reaction, roughly: *what's the point of having an MCP server if it can't create it?*

## What the MCP server actually is
It's a **reporting** tool: it lets an assistant *read* your analytics (reports, accounts, properties). It doesn't create properties or put a tag on a website. The thing I wanted, a tag on the site, is just code: a `gtag.js` snippet and a measurement ID. So I pasted the snippet from the GA dashboard and the assistant added it to the project the normal way. The MCP server becomes useful *after* that, to ask "what happened this week?"

## "Your Google tag wasn't detected"
I pushed, and Google still said it couldn't find the tag. The cause was boring: the measurement ID was read from an **environment variable that didn't exist in the production build**, so the deployed site had no ID. The fix (one commit) made the ID a built-in default in `src/lib/analytics.ts`, so the env var is optional. Then trigger a fresh deploy and check the page source for the tag, instead of trusting that the push worked.

## What I took from it
- Read what an MCP server's tools actually are before you plan around it. "Google Analytics MCP" sounds like it does analytics; it reads them.
- If a build needs configuration, give it a safe default, and verify on the live page.
$md$,
 'AI agents & MCP', array['MCP','Google Analytics','GA4','Next.js','Debugging'], 'draft', '2026-11-02T12:00:00+03:00'
where not exists (select 1 from blog_posts where slug = 'google-analytics-mcp-cant-install-analytics');

-- 4f) New: disk at 97%.
insert into blog_posts (title, slug, summary, content_md, category, tags, status, published_at)
select 'My homelab''s disk hit 97%. Here''s what I deleted, and what I refused to.', 'homelab-disk-97-percent-what-not-to-delete',
 'A busy Docker host, a nearly full root disk, and why deleting images by name nearly took out a running service.',
$md$
The Batcave runs about 70 containers on a small root disk. It reached **97%**, which is risky for production services (databases and ERP run on it). I asked my AI assistant to help me clean up, with one rule I repeated: **make sure no data is touched.**

## The order I insisted on
1. Before deleting anything in a project folder, make sure it's all **committed and pushed**. (For one project that meant creating a new private repo first and pushing it.)
2. Delete what's clearly dead: AI models I wasn't using, journal logs, browser caches, an old Chrome. Move an Arduino toolchain to the other disk.
3. *Then* look at the big things: Docker.

## The close call
The first list of "unused" Docker images was wrong. It matched **by name**, and it flagged `servixa-erp-whatsapp-bot`, which is a running service. It got redone **by image ID**, and then I checked that nothing running or configured used any image on the list.

That second check caught something real: an agent tool of mine (Hermes) has an image set as its **sandbox** in its own config file, so deleting it would have broken that tool even though no container was using it at that moment.

## What I didn't delete
- That sandbox image.
- The `uv` package cache (1.7 GB), because the clean failed: a running Python process (a live Telegram bot) held a lock on it. I didn't kill a bot to clear a cache.

## Moving Docker to the other SSD
For the move, the thing to know is that my WhatsApp bot's login session lives in a **folder in the repo**, not inside Docker, so moving Docker's data directory doesn't log it out. Once everything works from the new location, the old `/var/lib/docker` is deleted by hand with `sudo rm -rf`, because I wouldn't have an assistant do that one.

## Rules I'd keep
- Commit and push before you clean.
- Delete by **ID**, not by name.
- Check configs, not just running containers, before removing an image.
- Don't kill something live to free a cache.

TODO: what was the disk at when you finished, and how long did the whole cleanup take?
$md$,
 'Homelab & networking', array['Docker','Linux','Homelab','Disk','Housekeeping'], 'draft', '2026-11-10T14:00:00+03:00'
where not exists (select 1 from blog_posts where slug = 'homelab-disk-97-percent-what-not-to-delete');
