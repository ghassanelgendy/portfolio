# Batch 1 findings — 56 URLs from batch1.txt

Checked 2026-12-02 by fetching each URL with browser.open, verbatim from the file. No likes, comments, sign-ins, or purchases. Read-only.

## Summary

- **Total URLs:** 56
- **Live portfolio sites (readable):** 47
- **Dead / unfetchable:** 4 — Y0techsolutions (DNS fail), portfolio-flax-omega (no extractable content), portfolio-moaz-project (no extractable content), omarmo.is-a.dev (malformed URL in file: `Https://omarmo.is-a.dev`, not resolvable as written)
- **Skipped, not portfolio sites:** 5 — facebook.com/61596878470164, wa.me/201552244536, Itch.io (platform storefront), youtube.com/@eg_dev, linkedin.com/in/se-ammaryasser
- **Bilingual / Arabic:** only **1 fully bilingual portfolio site** (Saad Mohammed, AR/EN with RTL) and **1 Arabic-only portfolio** (Ahmed Espresso). A further ~8 sites are English-only but mention Arabic/RTL in a project or skill (Omar Salah, Ahmed4k4, Islam Abdelkarim, Seif Moustafa, M-Elhabib, Mohamed Eid, Ahmed Abdelkrim, Gamaltech). Arabic as a site language is almost absent in this batch, which is a real opening for Ghassan.
- **Note on thin / JS-only sites:** Sayed Mostafa (2 lines extracted), Ahmed Kareem (image-only), Reda Maher (live domain, no extractable text), Mena Emad (only first 37 lines extracted) all load but give the crawler almost nothing, so they read as near-empty. That is itself a flaw: if a portfolio is JS-only with no server-rendered text, it is invisible to crawlers and to a quick scan.

## Top 5 creative patterns in this batch

1. **Case-study format, not project cards.** The best sites give each flagship project a Challenge, What I built, and a hard metric (Hazem: 0 ticket overselling, 5 decoupled services; Elhussieny: schema checks, idempotent loads; Islam: 82ms checkout trace). Ghassan should do this for Servixa ERP, WhatsApp agent, n8n, lifeOS: problem, system, number.
2. **Live / interactive proof on the hero.** Islam Abdelkarim animates a real checkout request trace (POST /checkout, 82ms, cache hit, job, 200 OK). Aya Elsheikh frames the whole site as a terminal (`$ whoami`, `curl -i /status`, `GET /projects`). Youssef Salem shows real Flutter/BLoC code and hover-to-reveal effects. A live trace or terminal is far more convincing than a skill bar.
3. **Numbers as proof, not adjectives.** Abo-Alhuda: 10K+ downloads, 500 users/room. Islam: 20,000+ ISP subscribers. Mina Boules: 100+ projects, 50+ clients. M-Elhabib: 200 users, 28 paid subscriptions, 28 hacked sites recovered. Ghassan has real numbers too (117 AWS CU members, 12 bids, 7 Fiverr gigs, 8 services) and should lead with them.
4. **Roadmap / journey / "how I work" sections, honestly labelled.** Elhussieny labels Kafka/Databricks as "planned, not current experience". Ahmed4k4 has a full Engineering Roadmap (planned R&D, difficulty, stack). Hesham has a 5-month roadmap. Seif has "How I usually attack a software problem" in 4 steps. Honest planned-vs-shipped labelling builds trust.
5. **Bilingual as a selling point, not an afterthought.** Saad Mohammed sells "Arabic & English (RTL) Sites" as a service, with an AR/EN switch and bilingual project demos. Ahmed Espresso is fully Arabic RTL. Gamaltech and M-Elhabib lead with real Arabic-first client work (bilingual reading platform, Arabic POS, Arabic budget system). Almost nobody else does this. For Ghassan, EN/AR with proper RTL is the differentiator in this whole set.

## The 5 best sites in this batch

1. **https://elhussieny.site** — Elhussieny Sabry, Data Engineer. Best structure in the batch.
2. **https://hazem-portfolio-snowy.vercel.app/** — Hazem Saed, Java Backend. Best backend case studies.
3. **https://islam-abdelkarim.vercel.app/** — Islam Abdelkarim, Senior Backend. Best live/animated proof.
4. **https://ahmed4k4.vercel.app** — Ahmed Adel, Full-Stack + Embedded. Deepest site, 34 projects, bilingual work.
5. **https://seifmoustafa.portfolio-platform.scripe.org/** — Seif Moustafa, Software Engineer/Founder. Best product-storytelling, scroll case studies.

## Per-URL findings

### 1. https://hozayfa-portfolio.vercel.app/ — LIVE, EN only
Hero: "HOZAYFA — Full-stack developer focused on clean architecture, performance, and modern user experiences." Sections: About, Experience (2014-present, 5 roles), Education, Skills (with % bars), Projects (8, each with live link), Clients (logo strip), Contact.
Standout: experience-first layout with a real client-logo strip ("Trusted By") and live project links, rare in this batch. Flaw: skill percentages (Problem Solving 100%, Self-Learning 100%) are meaningless filler.

### 2. https://dev.mrecode.net — LIVE, EN only
Hero: "Mid-Senior Flutter Developer" (Mohammed El Shora), stats 4+ years, 20+ apps published, 19+ projects. Sections: Featured Projects (22 listed, mostly named links), CV download, GitHub/LinkedIn.
Standout: sheer volume as proof, 20+ published apps, and a personal Flutter package (mre_fields). Flaw: the project list is mostly bare links with no description, screenshot, or outcome, so it reads as a directory, not a portfolio.

### 3. https://facebook.com/61596878470164 — SKIPPED, not a portfolio site
Facebook profile link only, per task instructions.

### 4. https://intoolx.abdo-naser-channel1998.workers.dev — LIVE, AR only, NOT a portfolio
Hero: "أدوات أونلاين مجانية بالعربي: PDF وصور وحاسبات" (InToolX). A free Arabic tools site: 40+ tools (PDF, OCR, gold price, prayer times, inheritance calculator, CV maker), all client-side.
Standout: the best Arabic UX in the batch, a working product in Arabic, not a CV page. It proves Arabic-first tooling can be the portfolio itself. Flaw: it is not a personal portfolio at all, no author, no projects, no contact for hire.

### 5. https://ahmed4k4.vercel.app — LIVE, EN only (projects bilingual)
Hero: "Software and hardware, in one stack" (Ahmed Adel). Sections: Profile, Technical Expertise (huge skill lists), Experience, Selected Work (6 featured, "Browse all 34 projects"), Live from GitHub (auto-refreshed stats), Engineering Roadmap (12 planned R&D projects with difficulty + stack), What I Build, Education, Highlights, Contact.
Standout: the Engineering Roadmap is unique, each planned project has a problem, stack, and difficulty, plus bilingual projects (Arabic POS, bilingual corporate site with RTL). Flaw: overwhelming length and skill-list bloat, the page is a wall of tags that buries the best work.

### 6. https://portfolio-personal-2b.vercel.app/ — LIVE, EN only
Hero: "Amr Tarek — Frontend Engineer", "Available for Work". Sections: About, Tech Stack, Things I've Built, Services (6 service cards), Experience & Achievements (10 projects, 20 clients, 2 years), Contact.
Standout: services are sold as outcomes (conversion-focused landing pages, Core Web Vitals), not just a skill list. Flaw: generic template feel, and the "Things I've Built" section extracted with no project names or links visible.

### 7. https://omarsalah-portfolio.vercel.app/ — LIVE, EN only (projects RTL/bilingual)
Hero: "I'm Omar Salah — Full-Stack Developer", "Available for new opportunities", claims 99/100 PageSpeed on a production project. Sections: Featured Projects (5, with per-project tech tags incl. RTL/i18n), Skills & Technologies (grouped by level), Work Experience, Contact form.
Standout: every project lists its exact stack and notes RTL/i18n where relevant, and the 99/100 PageSpeed claim is a concrete number. Flaw: no screenshots or case-study depth, projects are short paragraphs.

### 8. https://wa.me/201552244536 — SKIPPED, not a portfolio site
WhatsApp link only, per task instructions.

### 9. https://abo-alhuda.pages.dev/ — LIVE, EN only
Hero: "Mohamad Adib Tawil — Flutter Developer & Mobile Application Engineer", "I turn complex product requirements into fast, resilient Flutter apps". Sections: Production stack, Shipped mobile products (with screenshots), Selected work, Engineering depth, How I engineer, Experience, Technology, About, Ways I can help.
Standout: real product numbers up front (10K+ LKLK downloads, 500 users/room) and real app screenshots, plus a "Ways I can help" services section. Flaw: most section bodies did not extract as text, so the site leans heavily on visuals and may read thin without them.

### 10. https://omvr-salah-portfolio.vercel.app/ — LIVE, EN only
Hero: "OMVR SALAH — Visual Architect", "CREATIVE PORTFOLIO", "Video Editor / Motion Designer / Visual Architect". Sections: Selected Work ("Work Universe"), Experience & Craft, Real Projects, Creative Workflow, Tools & Techniques.
Standout: the most visual/art-directed portfolio in the batch, big typography, portrait cutouts, "Intentional visual work" positioning. Flaw: almost no text content extracted, no project names, links, or outcomes, it is a mood piece, not a hire-me page.

### 11. https://elhussieny.site — LIVE, EN only — BEST IN BATCH
Hero: "Data systems that hold up." (Elhussieny Sabry, Data Engineer, Menoufia). Sections: About ("A builder's mind, not a tool list"), Toolkit (tap a badge to see its architectural role), Selected work (5 projects, each with "Validates:" label, e.g. RetailFlow Pipeline, Spark-Docker Lab), Engineering notes (6 short honest explainers: pipelines, B-Trees, Spark, Airflow, data quality, distributed systems), Credentials ("Proof, not promises", incl. NASA Space Apps 2026), Open source (real PRs to apache/airflow and pandas with links), Engineering roadmap (honestly labelled: completed / explored / in progress / planned), Contact.
Standout: the "Validates:" label per project, the engineering-notes blog, and real open-source PRs are the strongest proof pattern in the batch. Flaw: very long, and the roadmap section is dense; a visitor in a hurry could miss the projects.

### 12. https://maaydevelopers.com — LIVE, EN only (studio, not personal)
Hero: "From brief to launch with one accountable team." (MAAY Developers, Alexandria studio). Sections: stats (12 web launches 2024-2025, 6 teammates, 15+ clients), Meet the Team (6 named people with photos), Services (web, systems, mobile, e-commerce, SEO, maintenance), Partners, contact/hours.
Standout: team-first positioning with named people and a clear scope ("UX, PHP+SQL, hosting handover, post-launch training"). Flaw: no project case studies or links at all, so there is nothing to click through to.

### 13. https://abdallahseyam.com — LIVE, EN only
Hero: "Abdallah Seyam — Graphic & UI/UX designer shaping brands, campaigns, and digital products". Sections: Expertise (Brand Identity, Social Media, Thumbnails, UI/UX, Web & Print), Projects (selected work, mostly images), link to full Behance.
Standout: 3D portrait/illustration hero and a clear niche (Egyptian and Gulf audiences, thumbnails for CTR). Flaw: project section is image-only with no names, client, or outcome in the extracted text.

### 14. https://hazem-portfolio-snowy.vercel.app/ — LIVE, EN only — BEST BACKEND CASE STUDIES
Hero: "Hazem Saed — Java Backend Developer", "Engineering resilient Java & Spring Boot backends, event-driven microservices, and hardened APIs". Sections: Selected Work (4 flagship projects, each with Challenge / What I built / metric chips: 5 decoupled services, 0 ticket overselling, Outbox/Kafka, OAuth2/JWT rotation, ACID transfers), About ("I care about the parts users never see", 4 principles incl. "Earned Complexity"), Toolkit (5 grouped areas with narrative, not just tags).
Standout: the Challenge/What I built/metric-chip format is the single best project format in the batch, and "complexity should earn its place" is a memorable line. Flaw: no live demo links or GitHub links visible in the extracted text, so the proof is claims, not clickable.

### 15. https://The-forge-one.vercel.app — LIVE, EN only
Hero: "Hi, I'm Youssef — Full-Stack Developer" (Youssef Elmohamadi, "The Forge"), with a terminal prompt `youssef@forge:~$`. Sections: Featured Projects (4 e-commerce, each with Code + Live Demo links), Latest Blog Posts (5 posts with read time, e.g. Delegates in C#, React Fiber, Next.js 15 SEO bug).
Standout: the blog is genuinely technical and recent, and every project has both code and live demo. Flaw: hero is generic, and the blog thumbnails dominate the page, pushing projects down.

### 16. https://ahmednaser7.github.io/protofilio/ — LIVE, EN only
Hero: "I Build Scalable Android & Cross-Platform Mobile Apps" (Ahmed Abdelnaser, 3bnaser). Sections: Services (5: Android, KMP/CMP, UI/UX, Architecture, Backend), Featured Work, Website Projects, Testimonials (with client name + focus), Tech Stack, About (8+ apps shipped), Experience, Contact.
Standout: testimonials name the client and the outcome ("Brand clarity and lead quality"), and the site separates team work from solo work. Flaw: featured work extracted without project names or links, so the portfolio section is hard to evaluate from text alone.

### 17. https://www.behance.net/ibtesamekbal — LIVE, Behance profile (designer, not a site)
Profile: Ibtesam Ekbal, graphic designer, Egypt, member since 26 Aug 2026. Stats: 34 project views, 3 appreciations. Projects (6, all Arabic titles): complete visual identity for a sweets shop, logo for an education centre, identity, AI designs, restaurant social ads, drinks.
Standout: project titles in Arabic show a local-market niche (sweets shop, education centre, restaurants). Flaw: very new and very small (34 views), no about, no services, no contact, Behance-only.

### 18. https://mohamedkhaled-dev-portfolio.vercel.app/ — LIVE, EN only
Hero: "Mohamed Khaled AbdelSattar — Full-Stack Software Engineer, MEAN Stack & React 19". Sections: About (USP: premium high-converting UI/UX + performance + multi-layered security), Technical Skills, Work Experience, Featured Projects (Spider Math LMS, shoPRO e-commerce, with full stack + "Core Highlights & Architectural Decisions"), Other Production Projects, Education & Certifications, Contact.
Standout: flagship projects get an architecture-decisions write-up, not just a description, and the USP is stated up front. Flaw: long unbroken text, no screenshots in the extracted content, and the "Other Production Projects" section is a bare list.

### 19. https://youssef-salem-portfolio.vercel.app/ — LIVE, EN only
Hero: "Building Digital Experiences, One Line of Code at a Time." (Youssef Salem, Associate Flutter Developer @ Elsewedy Industries). Sections: interactive code snippets (real BLoC/Cubit + Sqflite code, hover-to-reveal, click-for-pulse), About, Interactive stack explorer (Mobile / Architecture / Backend), Experience, Education.
Standout: the most interactive hero in the batch, real code on the page, and an interactive node map of the stack. Flaw: the page extracted with no project list or contact visible, the interactivity may be hiding the actual work.

### 20. https://robertromany.com — LIVE, EN only
Hero: "Android & KMP apps, built down to the last detail." (Robert Romany, Android & Kotlin Multiplatform Engineer, Tanta). Sections: About, "How I work with clients" (1. A clear proposal, priced line by line, total updates live; 2. Approval locks scope; 3. A live roadmap / progress tracker).
Standout: the client-process section is unique, it sells a proposal + live roadmap as a product, which is exactly what a freelance client wants to see. Flaw: only the first 31 lines extracted, no project list visible in the text, so the work itself is not shown here.

### 21. https://porfilio-xi.vercel.app — LIVE, EN only
Hero: "Omar Mehawed — IT Developer", "Building systems people actually use". Sections: About, Experience (PR lead, IoT instructor, ITI Laravel intern, NTI Linux admin), Projects (12, software + hardware, incl. hospital management, pharmacy, law firm, LMS, smart robotic hand, medical robot), Skills (incl. AWS, Docker, Linux, networking), Credentials (10 certs/courses), Achievements (ECPC 2026, 7th), Education, Contact.
Standout: the widest range in the batch, software + hardware + teaching + sysadmin, with real client projects named. Flaw: project descriptions are one-liners, and the site is a long CV-style scroll with no case-study depth or live links in the text.

### 22. https://minaboules.com/ — LIVE, EN only
Hero: "Thoughtful websites. Distinctive experiences." (Mina Boules, Developer/Designer/Educator, 5+ years). Sections: Selected work (4 projects), About, Expertise (7 areas), Professional experience (9 roles), Skills, "AI in my workflow" (ChatGPT, Codex, Canva, Claude, what each is used for), SEO / Search, structure & performance (4-step process), Technical content (reels), Achievements (38 websites, 13 industries, awards), Certificates, Personal info.
Standout: the "AI in my workflow" and SEO sections are rare and honest, they show process, not just output. Flaw: selected work extracted without project names or links, so the work section is headlines only.

### 23. https://mohammed-siddiq.lovable.app — LIVE, EN only
Hero: "Mohammed Ahmed Siddiq — Flutter & AI Engineer", "Available for opportunities". Sections: About, Education, Career Goals (AI-Powered HealthTech Architect), Skills & Stack, Featured Projects (3: Clinical Decision Support, Healthcare Companion, AI Study Buddy), Certifications, Content Creation (@Siddiq0X, tutorials), Testimonials (3, named), Contact.
Standout: a clear niche (HealthTech + AI + Flutter) and named testimonials with roles. Flaw: Lovable-template look, only 3 projects, and the testimonials read generic.

### 24. https://www.shireff.dev/ — LIVE, EN only
Hero: "Shireff Nady — Front-End Developer", "Building Great Softwares". Sections: quality/speed/accessibility value props, Tech Stack (each tech tagged "Used In" with real project names: nestating, hardnona, oura, floosak), Featured Works, Recommendations (pulled live from LinkedIn, "Getting feedback..." on load), Contact.
Standout: the "Used In" tag per technology is a smart proof device, it ties every skill to a real project. Flaw: Featured Works extracted with no project details, and the recommendations section was still loading.

### 25. https://gamaltech.info — LIVE, EN only (projects AR/EN, studio)
Hero: GTech by Gamal Abdelaty, "Custom ERP, CRM & Business Software" (Cairo studio). Sections: Projects (ReadiVore bilingual AR/EN reading platform with MCP server; EV Lab ROX showroom, 26 angles, 95 products; Kandeel Arabic/English studio site with CMS; Art Vision agency site, 130+ videos), Articles (AI prices forecast), prices USD 59-1,200, contact.
Standout: real client projects with specific numbers (26 angles, 95 products, 130 videos) and published prices, plus genuinely bilingual Arabic work. Flaw: it is a studio site, not a personal portfolio, and the hero is a project list with no personal intro.

### 26. https://omar-abdelaleem.vercel.app/ — LIVE, EN only
Hero: "Omar Abd El-Aleem — Creative Front-End Developer". Sections: Featured Projects, About, Skills (16 tags), Experience (iSchool instructor, 100+ students; embedded engineer, 20% perf improvement), Resume, Featured Projects again (Food Ordering, LMS, Basket E-Commerce, Chat App).
Standout: teaching experience with a number (100+ students mentored) is a differentiator. Flaw: copy-paste error, the same food-ordering description is repeated verbatim for Basket E-Commerce and the Chat App, which kills credibility.

### 27. https://ahmedabdelkrim125.github.io/my-profile-/ — LIVE, EN only
Hero: "Ahmed Abdelkrim — Flutter Developer", "Building cross-platform mobile experiences". Sections: About (Sanad volunteer app, 3rd place university award; Alamashi delivery app, team lead), Skills with % (incl. "RTL / Arabic Support 90%"), Projects, Contact.
Standout: a real social-impact project (Sanad, for the Egyptian Fund for Drug Control) with an award, and RTL/Arabic support listed as a skill. Flaw: Projects section extracted empty, no project cards visible in the text.

### 28. https://abdelrhman-youssef01.github.io/DEVELOPMENT-PORTFOLIO/ — LIVE, EN only
Hero: "Hello, I'm Abdelrhman — Full Stack Developer", "I build web apps from the database to the interface". Sections: Skills (Front-End / Back-End / Database), Experience & Education (PHP dev at Createivo, full-stack course), Projects (3: marketing portfolio, Singitronic e-commerce, grocery e-commerce), Certificates, Contact.
Standout: short and honest, a junior portfolio that does not overclaim. Flaw: only 3 projects, all e-commerce/portfolio templates, no live links in the extracted text.

### 29. https://menaemad.vercel.app — LIVE, EN only (partial extract)
Hero: "Mena Emad Sawares | Full-Stack MERN Developer", "Engineering intelligent. Building secure. Creating beyond." Sections: About (started at 14, now 19, Mallawi/Minya, mentoring), Featured project CFF AI (Chat for Faculty, AI academic assistant, React/Node/Gemini).
Standout: an AI product with a clear user (university students) and a personal story (coding since 14). Flaw: only the first 37 lines extracted, so most of the site could not be assessed from text.

### 30. https://islam-abdelkarim.vercel.app/ — LIVE, EN only — BEST LIVE PROOF
Hero: "I build the systems your business runs on." (Islam Abdelkarim, Senior Backend Engineer). Sections: animated live request trace (POST /checkout, cache hit, job, 200 OK in 82ms), 3 principles (Make complexity legible / Design for the next load / Ship with a feedback loop), Toolkit (8 grouped areas), Selected work (12 projects: bilingual recruitment marketplace, Arabic/English learning platform with Kashier + double-entry ledger, Egyptian accounting ERP with Arabic PDF reports, ISP billing for 20,000+ subscribers, microservices video platform, etc.), Experience.
Standout: the animated checkout trace is the best hero in the batch, and the projects are real client systems with scale numbers. Flaw: stats row extracted as "0+, 0%, 0+" (animated counters not yet loaded), so the numbers are invisible to a crawler/quick scan.

### 31. https://mohamed-eid-masoud.vercel.app — LIVE, EN only
Hero: "Data Analyst & Software Developer" (Mohamed Ahmed Eid, BIS graduate, Cost Accountant at EFIC). Sections: About (GPA 3.60, Athar winner 50,000 EGP, ECPC qualifier, 200+ LeetCode/Codeforces), Technical Expertise (4 areas with % bars), Experience, Certifications & Honors, Featured Portfolio with video demos (each project has a video length, e.g. cost model 02:22, dashboards, ZenzoneHub coworking platform).
Standout: every project has a video demo, and the projects mix data, ML, and full-stack with real business numbers ($609K sales, 66.67% margin). Flaw: very long, skill % bars everywhere, and the mix of accounting + data + web makes the positioning blurry.

### 32. https://Y0techsolutions.y0ussef.com — DEAD
browser.open failed: network/DNS error, page not found. No content retrieved. Do not treat as a portfolio.

### 33. https://portfolio-flax-omega-pijhwk0dce.vercel.app/ — DEAD / NO CONTENT
browser.open failed: page had no extractable content. Likely a blank/JS-only Vercel deploy. Do not treat as a portfolio.

### 34. https://heshamsamedesignportfolio-1.vercel.app/ — LIVE, EN only
Hero: "Hesham Abdalhmyed — Data x ERP", "Accounting foundation meets ERP thinking and analytics execution." Sections: Profile (Accounting / ERP-Odoo / Analytics), Capability Map (skill % bars), Selected Work ("Proof, not just promises", Business Data Dashboard + Odoo x Data concept + capstone question "What is driving sales and inventory performance?"), Roadmap ("Five months. One direction.", 5 steps), Contact (Qena).
Standout: the capstone-question format and a dated 5-month roadmap are honest and focused, and Data x ERP is a clear niche. Flaw: only one real project shown, the rest is a plan, and skill % bars again.

### 35. https://ahmed-espresso.pages.dev — LIVE, ARABIC ONLY
Hero: "أهلًا، أنا أحمد إسبريسو" (Ahmed Espresso, web + Android developer), "مطوّر ويب و أندرويد، أحوّل الأفكار إلى واقع رقمي", "متاح للعمل". Sections (extracted): tech list (HTML, CSS, JS, TS, Angular, React, Bootstrap, Node, NestJS, MySQL, PostgreSQL, GitHub, Git, PWA, Docker, Linux, Capacitor, Cloudflare, Render).
Standout: the only fully Arabic portfolio in the batch, RTL, with a memorable personal brand name. Flaw: only 9 lines extracted, almost no sections, projects, or contact visible, so it reads as a landing stub, not a full portfolio.

### 36. https://Itch.io — SKIPPED, not a portfolio site
Platform homepage (game storefront), per task instructions.

### 37. https://youtube.com/@eg_dev?si=k4YMVXtEG36cCNp2 — SKIPPED, not a portfolio site
YouTube channel link only, per task instructions.

### 38. https://seifmoustafa.portfolio-platform.scripe.org/ — LIVE, EN only — BEST PRODUCT STORYTELLING
Hero: "SEIF MOUSTAFA — I take software from the messy idea to the working product." (Seif Moustafa, Software Engineer / Founder / Technical Architect, Cairo). Sections: Selected work, "Different products. Different engineering problems." with scroll case studies (SCRIPE, a sports-academy operating system, .NET 10 / Next.js 16 / Flutter / Modular Monolith, with a live academy-status mock), More work (Portfolio Platform, Transport Terminal, EKM invoicing, OHS Arabic-first oil-remediation learning app, Egypt Marketing, bilingual admin/RTL patterns), Open source (BTD tooling, AstraFlow), "How I usually attack a software problem" (4 steps: Start with the product / Keep boundaries explicit / Build the surface too / Ship the boring parts).
Standout: scroll-driven case studies, a founder story, and the "ship the boring parts" principle, plus Arabic-first and bilingual/RTL work named explicitly. Flaw: the scroll case-study format means only the first project is fully visible without scrolling, and there is no pricing or contact in the extracted text.

### 39. https://0xwo1vreen.github.io — LIVE, EN + AR touch (minimal)
Hero: "Ammar Ashraf | 0xWo1vreen", Quran verse "وَأَن لَّيْسَ لِلْإِنسَٰنِ إِلَّا مَا سَعَىٰ", and "المس الشاشة أو اضغط أي مفتاح لتشغيل الصوت" (tap to play sound).
Standout: the most unusual hero in the batch, audio-gated, Arabic verse as the entire message. Flaw: only 4 lines extracted, no projects, skills, or contact visible without interaction, so it is unusable as a hire-me page from text alone.

### 40. https://aya15elsheikh.github.io/aya-portfolio/ — LIVE, EN only
Hero: "Aya Elsheikh — Backend Engineer & Security Researcher", framed as a terminal: `route: /`, `$ whoami`, `$ curl -i /status` (200 OK, stack Laravel/FastAPI/MySQL/Redis/Docker, focus secure APIs, FFUF'd and Burp-tested). Sections: About, Education, Experience (Junior SWE at Dayra for Microfinance), Projects (AI Mission Control with Egyptian Space Agency, PPS profiling system, event/restaurant booking), Skills, Leadership, Contact, all as terminal commands (`GET /about`, `GET /projects`, `POST /contact`).
Standout: the terminal framing is consistent end-to-end and fits the security niche perfectly, and the EgSA mission-control project is a strong differentiator. Flaw: the terminal gimmick makes the page long and hard to skim, and the same contact section is duplicated.

### 41. https://sayed-mostafa.pages.dev/ — LIVE, EN only (near-empty extract)
Only 2 lines extracted: "Sayed Mostafa · Portfolio" and a wave emoji. The site is live but gives the crawler almost nothing.
Standout: none assessable. Flaw: JS-only / image-only, invisible to text extraction, a cautionary example.

### 42. https://ahmedelargantene-gif.github.io — LIVE, EN only (company site, thin)
Hero: "Future Tech | Software and AI company" (Eng Ahmed Ragab, Eng Abrar Yasser). Only a logo, 4 numbered items, phone 01207178123, Facebook/Freelancer/Kafiil links.
Standout: none as a portfolio. Flaw: it is a company landing stub with no services, projects, or about text.

### 43. https://hassansamhan.site — LIVE, EN only
Hero: "Hassan Mohamed Samhan | Full-stack & Frontend Developer". Sections: Skills (with %: Next.js 94%, React 95%, Double-Entry Accounting & ERP 85%, Windows Server, Troubleshooting), Experience ("bridges frontend and IT infrastructure"), Case Studies ("Real projects. Real problems. Real impact. Click any card"), Social Proof, What I'm doing Now, Latest Articles, Contact (Cairo).
Standout: the frontend + IT infrastructure bridge is close to Ghassan's own mix, and "Double-Entry Accounting & ERP" as a skill is a real niche. Flaw: case studies and articles extracted with no titles or links, so the proof sections are empty in text.

### 44. https://Https://omarmo.is-a.dev — MALFORMED, UNFETCHABLE
The URL as written in batch1.txt (`Https://omarmo.is-a.dev`) is not a resolvable public URL; browser.open rejected it. Likely intended as https://omarmo.is-a.dev, but per instructions it was not guessed or fetched. Recorded as dead/malformed.

### 45. https://ahmed-karim-portfolio.pages.dev/ — LIVE, EN only (image-only)
Hero: "Ahmed Kareem — Flutter Firebase", with 6 avatar images (hero, coding, relaxed) and numbered slides 01-06.
Standout: avatar-based visual identity is memorable. Flaw: almost no text at all, no projects, skills, or contact in the extract, so it cannot be judged as a portfolio.

### 46. https://ahmedbarakat207.github.io — LIVE, EN only (retro theme)
Hero: "Ahmed Barakat", with a Windows 95 / retro desktop theme: "My Future", "Bimbow 96", MS-DOS Prompt, Doom 95, Minecraft, Start bar, 12:00 PM. Links: GitHub, Codeforces, LinkedIn, YouTube. Sections: Projects (images only).
Standout: the most distinctive visual theme in the batch, a full retro OS as a portfolio, instantly memorable. Flaw: project content is images only, no names or descriptions in the text, so the theme carries the whole site.

### 47. https://adeebalsaleh.me — LIVE, EN only
Hero: "Mohammad Adeeb Alsaleh — Software Engineer & AI Developer", B.Sc. Intelligent Software Engineering, SPU, Class of 2026. Sections: Certifications & tracks (Spec-Driven Full-Stack), process (Requirements & Spec Analysis / Database & API Design / Frontend & AI Implementation / Testing & Documentation), FAQs, Contact.
Standout: "Spec-Driven" positioning and a process-first layout (spec before code) is unusual and credible for AI work. Flaw: no projects listed in the extracted text, so the process has no proof attached.

### 48. https://my-personal-portfolio-nu-six.vercel.app — LIVE, BILINGUAL AR/EN — ONLY FULLY BILINGUAL SITE IN BATCH
Hero: "Saad Mohammed | Frontend Developer (React, Next.js)", "Languages AR / EN". Sections: Services (Websites & Landing Pages / Web Apps with React & Next.js / Arabic & English (RTL) Sites, "One site in both languages with a correct right-to-left layout and a language switch"), Career & Experience (Route Academy, ITI, GitHub 15 projects), Featured projects (8, each with live demo + GitHub: FreshCart bilingual EN/AR RTL e-commerce, Social App, Adasa Arabic photography blog, NutriPlan, COSMOS, Kanban, ContactHub, QuizMaster, Clarity), About, Stack (incl. Claude/Cursor/Codex), Contact.
Standout: the only site in the batch that treats bilingual AR/EN + RTL as a headline service, with bilingual projects to prove it. This is the closest model for what Ghassan wants. Flaw: hero stats extracted as "+0 Projects on GitHub, +0 Featured apps" (animated counters not loaded), and the design is a standard template.

### 49. https://www.reda-maher.com — LIVE, EN only (JS-only extract)
Domain resolves, title "Reda Maher (RABYOO) | Full-Stack Software Engineer", description "building modern, scalable web applications". Only 4 lines extracted, no sections.
Standout: custom domain + personal brand name (RABYOO). Flaw: JS-only, no server-rendered text, invisible to a quick scan or crawler.

### 50. https://www.linkedin.com/in/se-ammaryasser?utm_source=share_via&utm_content=profile&utm_medium=member_ios — SKIPPED, not a portfolio site
LinkedIn profile link only, per task instructions.

### 51. https://be.net/yrwork — LIVE, Behance profile (designer)
Profile: Yassir Muhammad, Designer, Alexandria, Egypt (Behance). Intro: "First Spark" (photography since age 10), "The Discovery" (2017 trend app...).
Standout: a personal story intro, not just a work grid. Flaw: Behance-only, no services, pricing, or contact in the extract, and the story cuts off at "Read More".

### 52. https://karimstudio.com/Portfolio/ — LIVE, EN only
Hero: "Karim Abd-Albaky — UI/UX Lead | Karim Studio", "I design human-centered digital experiences for SaaS and technology brands". Sections: 12 numbered case studies (Malabna, Saudi Ministry of Sport; Roayah e-learning; Riyada; Necklace Shop e-commerce; Car Service; Fleet App; PetroApp NFC fuel fintech; Station Workers; Car Washing; Pansy Shop; Screen 2 Script; Social Media Design), Design Philosophy ("Great design is invisible until you need it, and unforgettable once you've felt it").
Standout: 12 real case studies with client, year, and category, and a strong design-philosophy line. Flaw: image-led, no case-study text in the extract, so the work is thumbnails, not stories.

### 53. https://m-elhabib.dev — LIVE, EN only (projects AR/EN)
Hero: "Mohamed Elhabib — Backend & DevOps Developer", "I build web systems and keep them running after launch." (Django, Linux, Docker, Gulf/Sudan clients). Sections: Projects (Mizan bilingual AR/EN budget system for a Saudi org; Rose Gate offline POS; SpeakUp bilingual AR/EN institute site; Cevehat Saudi CV/job platform, 200 users, 28 paid subs; Nit, a small Git in Rust), Experience (recovered 28 hacked sites, secured 25+ systems, moved to AWS), Education (B.A. Arabic Language and Literature, first-class honours), Skills (Core / Infrastructure / AI-assisted delivery, honestly separated), Languages (Arabic native, English B2), Achievements (Nafir Hackathon 1st place).
Standout: the most honest site in the batch, it separates "Core (I write and debug this myself)" from "AI-assisted delivery", gives real client numbers, and the Arabic-literature degree is a memorable differentiator. Flaw: plain text layout, no screenshots or live links in the extract.

### 54. https://ahmed-asem-portfolio-72423.web.app/ — LIVE, EN only
Hero: "Ahmed Asem — AI Engineer with breadth in Data Engineering", quote "I don't just build models; I understand and engineer the data systems that make intelligent systems possible." Sections: About, Trajectory (Data Foundation → Engineering → ML → Deep Learning → AI Systems), Competencies (Data Engineering / AI & ML), Selected Evidence (5 projects, each with "The Problem": Clinical DDI Knowledge Graph + Agentic RAG, Driver Drowsiness Detection, Daftrak دفترك offline sales desktop app, Crop Recommendation, Image Processing Studio), Journey (DEPI, NTI, Fly Rank, Huawei, El-Bedaya).
Standout: every project leads with "The Problem", and the Trajectory line is a clean narrative device. Flaw: no live links or metrics in the extracted text, and the site is text-heavy with one photo.

### 55. https://portfolio-moaz-project.web.app — DEAD / NO CONTENT
browser.open failed: page had no extractable content. Likely a blank/JS-only Firebase deploy. Do not treat as a portfolio.

### 56. https://mano-portfolio.hebsjmanoo.workers.dev/en — LIVE, EN only (/en path, Arabic likely at /ar)
Hero: "Mohammed Mahmoud — Software Developer", terminal style `➜ ~/mohammed-mahmoud whoami`, "Code that ships. Telegram bots, backends and web apps." Sections: About (15 projects, coding since 2023, 27+ technologies), Tech stack (grouped), Projects (15, each as `~/projects/<slug>` with stack array: Cinema Hub streaming, Alpha Gym, Space Store top-ups, Mr Nano car care, GameCharge marketplace, Nokaty app, Smart Academic System, Telegram bots, Fasah Fleet Booking, Business Ledger Bot, Store Bot, UC Watch price tracker), Services (7), Journey, Certifications ("will be listed here soon").
Standout: the `/en` path implies a bilingual structure, the terminal `~/projects/<slug>` format is consistent and memorable, and Telegram bots/automation is a clear niche with 15 projects. Flaw: certifications section is empty ("will be listed here soon"), and the site is very long.

## What Ghassan should steal (batch 1 only)

- From Elhussieny: "Validates:" per project + engineering notes + real open-source PRs + honest roadmap labels.
- From Hazem: Challenge / What I built / metric chips per flagship project.
- From Islam: a live animated trace (for Ghassan: a WhatsApp order flowing through n8n → ERPNext, or an AWS deploy pipeline) as the hero proof.
- From Seif: scroll case studies + "How I work" in 4 steps + founder/product story.
- From Saad: bilingual AR/EN + RTL as a headline service, not a footer toggle. From Ahmed Espresso: a fully Arabic version exists and is memorable.
- From Aya / Mano / Ahmed Barakat: a consistent theme (terminal, retro OS) beats a generic template, but only if the projects are still readable as text.
- Avoid: skill % bars (everywhere, meaningless), copy-pasted project descriptions (Omar Abdelaleem), JS-only sites with no extractable text (Sayed Mostafa, Reda Maher, Ahmed Kareem), animated counters that read as 0 (Islam, Saad), and "will be listed here soon" placeholders (Mano).
