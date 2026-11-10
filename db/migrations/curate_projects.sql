-- Curate the Projects page: keep the 13 best finished projects, give them demos and screenshots,
-- move everything else to draft (nothing is deleted) and tell their story in three journey posts.

-- 1) Demo links and screenshots for the projects that have something to show.
update projects set images = '[{"url":"/projects/lifeos-desktop.jpg","alt":"lifeOS landing page"},{"url":"/projects/lifeos-mobile.jpg","alt":"lifeOS on a phone"}]'::jsonb
 where slug = 'lifeos';
update projects set demo_url = 'https://sakina-lyart.vercel.app',
  images = '[{"url":"/projects/sakina-desktop.jpg","alt":"Sakina home screen"},{"url":"/projects/sakina-mobile.jpg","alt":"Sakina on a phone"}]'::jsonb
 where slug = 'sakina';
update projects set demo_url = 'https://servixa-it.com',
  images = '[{"url":"/projects/servixa-desktop.jpg","alt":"The Servixa IT website"},{"url":"/projects/servixa-mobile.jpg","alt":"The Servixa IT website on a phone"}]'::jsonb
 where slug = 'servixa-it-platform';
update projects set demo_url = 'https://mazad.servixa-it.com',
  images = '[{"url":"/projects/tender-radar-desktop.jpg","alt":"The tender radar dashboard"},{"url":"/projects/tender-radar-mobile.jpg","alt":"The tender radar on a phone"}]'::jsonb
 where slug = 'tender-radar';
update projects set images = '[{"url":"/projects/sandbox-siege-architecture.png","alt":"Sandbox Siege system architecture"}]'::jsonb
 where slug = 'sandbox-siege';

-- 2) The best finished projects, in order.
update projects p set sort_order = k.n, status = 'published'
  from (values
    ('sandbox-siege', 10), ('erp-mcp-agent-gateway', 20), ('lifeos', 30), ('servixa-it-platform', 40),
    ('n8n-oracle-cloud-always-free', 50), ('devlaunch-internal-developer-platform', 60), ('tender-radar', 70),
    ('mouse-sebha', 80), ('chronos-minimal', 90), ('sakina', 100), ('network-tracker-captive-portal', 110),
    ('windows-app-isolation', 120), ('batcave-homelab', 130)
  ) as k(slug, n)
 where p.slug = k.slug;

-- 3) Everything else goes back to draft (hidden, not deleted). Their story is in the journey posts below.
update projects set status = 'draft', sort_order = null
 where status = 'published'
   and slug not in ('sandbox-siege','erp-mcp-agent-gateway','lifeos','servixa-it-platform','n8n-oracle-cloud-always-free',
                    'devlaunch-internal-developer-platform','tender-radar','mouse-sebha','chronos-minimal','sakina',
                    'network-tracker-captive-portal','windows-app-isolation','batcave-homelab');

-- 4) Journey posts.
insert into blog_posts (title, slug, summary, content_md, category, tags, status, published_at)
select 'My university projects, in the order I built them', 'university-projects-in-order',
 'From HTML exercises to a genetic-algorithm diet planner: what I built at Cairo University, year by year.',
$md$
These are the projects from my time at Cairo University. They're not on the Projects page any more, because they're coursework and the page is for work I'd put in front of an employer. They're still where I learned to build things, so here they are in order.

## 2023: the web basics
- **Sign Up Form** and **Etch A Sketch** came out of [The Odin Project](https://www.theodinproject.com/) curriculum: HTML, CSS and JavaScript. Etch A Sketch is a small pixel-art drawing page, and both are still live on GitHub Pages.
- **Zeptoshop** is a C++ command-line image editor, described in the repo as "Photoshop for people who don't care about features". It was an exercise in object-oriented design.
- **Vole Machine** is a simulator for a toy CPU, written in C++. It has its own `BigReal` number class, some static code analysis for code quality, and a GUI built with wxWidgets.

## 2024: bigger programs
- **Game Shelf** is a collection of classic board games in C++, with a console version and a wxWidgets GUI version of the same games.
- **BiblioSync** is a library website in Django where users can browse and borrow books. 
- **CPU Scheduler** is a Java simulation of FCFS, SJF, Priority and Round Robin scheduling, with real-time process simulation, performance metrics and JUnit tests.
- **CLI Simulation** is a Java command-line program that simulates operating-system ideas: processes, a file system and memory allocation.

## 2025: algorithms and AI
- **Go-moku** is a Gomoku game in Python with a Tkinter interface. The computer opponent uses minimax with alpha-beta pruning.
- **Diet Planner** uses a genetic algorithm to plan diets.

## Also
- **CGPA Calculator** is a small web page for CU FCAI students to work out their GPA. It has 4 stars on GitHub and is live at [ghassanelgendy.github.io/GPA-calculator](https://ghassanelgendy.github.io/GPA-calculator/).

All of the source is on [my GitHub](https://github.com/ghassanelgendy).
$md$,
 'Project journeys', array['University','C++','Java','Python','Django'], 'draft', '2025-06-01T12:00:00+03:00'
where not exists (select 1 from blog_posts where slug = 'university-projects-in-order');

insert into blog_posts (title, slug, summary, content_md, category, tags, status, published_at)
select 'Chronos: from a C# desktop app to a Rust tracker', 'chronos-csharp-to-rust',
 'My screen-time tracker, built twice: a Windows app in C# and WPF, then a lightweight cross-platform version in Rust.',
$md$
Chronos is a screen-time tracker I've now built twice.

## Version one: C# and WPF (January 2025)
The first Chronos was a Windows desktop app in C# and .NET with a WPF interface. It tracks which apps you use and for how long, and it shows you the numbers so you can see your habits. It's my most-starred repository (9 stars), and its screenshot is still on GitHub: [chronos-screentime](https://github.com/ghassanelgendy/chronos-screentime).

## Version two: Rust, Linux and Windows (August 2026)
[Chronos Minimal](https://github.com/ghassanelgendy/chronos-minimal) is the rewrite, in Rust. It runs in the background on **Linux and Windows** and tries to use almost no CPU or RAM.

- **Linux:** it reads the active window through AT-SPI2, X11/XWayland and GNOME Mutter, and puts an icon in the tray.
- **Windows:** it polls the foreground window with the Win32 API.
- **Websites:** it recognises more than 70 web apps by name and ignores internal browser pages like "New Tab". An optional extension for Chrome, Edge, Brave and Firefox reports the exact URL, so it doesn't have to guess from window titles.
- **Idle time:** it pauses when there's no keyboard or mouse input.
- **Sync:** usage snapshots go to Supabase through an Edge Function, cached locally so it writes as little as possible. Personal logs stay on your machine.

It's at release 0.2.8.

TODO: why did you rewrite it in Rust instead of extending the C# version? (Linux support, resource use, something else?)
$md$,
 'Project journeys', array['Rust','C#','Linux','Windows','Supabase'], 'draft', '2026-08-30T12:00:00+03:00'
where not exists (select 1 from blog_posts where slug = 'chronos-csharp-to-rust');

insert into blog_posts (title, slug, summary, content_md, category, tags, status, published_at)
select 'Smaller projects, tools and client builds', 'smaller-projects-and-client-builds',
 'The rest of what I''ve built: AWS experiments, tools for myself and other people, and client work, with what exists and what doesn''t.',
$md$
The Projects page only shows the work I think is strongest and finished. Here's the rest, with what each one is and what state it's in.

## AWS and cloud
- **Quik-do** is a serverless to-do app on AWS: Lambda, API Gateway and DynamoDB, with Firebase handling logins. It's live on [GitHub Pages](https://ghassanelgendy.github.io/quik-do/), and the story of building it is in my post "Serverless Infrastructure Dilemma".
- **Swift Entry** is a face-recognition attendance system: FastAPI, YuNet for detection, SFace for recognition, running on EKS with RDS and S3. The repo has the Terraform, a Dockerfile and tests, but there's no public deployment.
- **AWS Academy labs in Terraform** is self-study: the Architecting on AWS challenge labs (VPC, S3, EC2, databases and networking) rebuilt as Terraform modules.

## Tools for myself and other people
- **Egyptian ID OCR** is my extended fork of an open-source project. I added a better preprocessing pipeline, a synthetic data generator, a CRNN you can train, and a Streamlit UI to tune it.
- **Al-Bahith** reads historical biography documents (.docx), pulls out teachers, students and relatives, and draws a relationship graph. It ships as a standalone `.exe`, built by GitHub Actions.
- **SlideStitch** turns a PowerPoint and a list of timestamps into a video walkthrough, with gap handling and export settings, in a Gradio interface.
- **pharmOS** is a pharmacy system covering point of sale, inventory, prescriptions and supplier orders, with an Express API and MongoDB in Docker.
- **ESP32 home automation** controls an air conditioner and an LED strip over IR and switches four relays, bridged into Apple HomeKit by Homebridge. The code is in [esp32-homekit](https://github.com/ghassanelgendy/esp32-homekit).

## Client builds
- **A wedding website** with an admin panel, where guests upload photos and videos straight to Cloudflare R2.
- **A restaurant ordering site and a multi-branch POS** with an offline-first hub, online orders and table bookings.
- **A supermarket POS on ERPNext** with barcodes, weighed items and supervisor PINs.
- **Lead capture and WhatsApp campaigns** for small business sites: a form that alerts the owner, Google Analytics, and an opt-in campaign system.
- **A content pipeline** for the AWS Student Builder Group, which drafts posts and sends each to Telegram for approval.

The client code is private, so there are no links, but I'm happy to talk through any of them.
$md$,
 'Project journeys', array['AWS','Python','Automation','Client work','Homelab'], 'draft', '2026-11-10T15:00:00+03:00'
where not exists (select 1 from blog_posts where slug = 'smaller-projects-and-client-builds');
