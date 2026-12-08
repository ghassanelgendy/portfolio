# Batch 4 findings — portfolio-376

Source file: `~/workspace/freelance/portfolio-376/batch4.txt` (55 URLs)
Checked: 2026-12-02, via browser.open, read-only.
Status: **COMPLETE except 1 — 54 of 55 URLs attempted. The 1 remaining (ibrahimhafez.pages.dev) failed to resolve in browser.open and must not be retried per tool instruction; it is not judged live or dead.**

## Top section (updated 2026-12-02, remainder completed)

- Total URLs in batch: 55
- Live personal portfolios inspected, whole batch: 39
  - Original run: 12 live personal portfolios (+ Prolio, an AI portfolio-builder product, not a personal portfolio)
  - Remainder run: 27 live personal portfolios (21 with substantive content, 6 live but thin/unreadable: Makarios Fared, Mo Morshedy, Ahmed Ali Ghazy loading-only, Mohamed Atallah name+phone only, Bishoy Adly headings only, Ahmed Hossam empty sections)
- Dead / blocked / unreadable, whole batch: 6
  - Original: eyadghonem.ghoneimai.com, hassanmaryani.com (firewall), mohamedayman-polyvinchi.vercel.app (timeout, unknown)
  - Remainder: portfolio-cxjk10197-abnselim123-9718s-projects.vercel.app (Vercel protected deployment, login required), portfolio-mauve-five-9fkcjvdel8.vercel.app (page not found, no extractable content), osama.osamaoriginal77.workers.dev (page not found, no extractable content)
- Separate / not a standalone portfolio site, whole batch: 7
  - Original 5: Facebook profile, Google Drive folder, Behance profile, GitHub profile, YouTube playlist
  - Remainder 2: eltabarani.com (Arabic programming blog, not a portfolio), startup27.rockaidev.com (Egyptian Startups eBillboard, advertising product, 55 EGP per square)
- Malformed URL, not fetched: 1
  - `Https://Fayyad.tech` — scheme is duplicated / malformed in the source file
- Unattempted: 1
  - ibrahimhafez.pages.dev — browser.open failed with "requires a resolvable public HTTP(S) URL", no HTTP status. Not retried, not judged. Do not treat as live or dead.
- Bilingual / Arabic, whole batch: **1 Arabic-only full portfolio site (ibrahimfares.dev), 1 bilingual portfolio (sadek-codebase-web.vercel.app/en, multilingual portfolio+CMS), 1 Arabic-only blog (eltabarani.com).**
  - No other inspected site in this batch had a full EN/AR switcher or an Arabic version of the site itself. Arabic appears far more often as a feature of the *products* (bilingual AR/EN apps, Arabic-first apps, Arabic RTL) than of the portfolio site.
  - This is still a clear gap for Ghassan: a real EN/AR switcher would already stand out in this batch.

## Top 5 creative patterns in this batch (inspected sites only)

1. **Case study, not card grid.** The best sites tell one problem, what broke, what they changed, and the result. Ahmed Gad: reels feed stuttered, replaced the Flutter video plugin with native Media3 / iOS players, preloading and caching, smooth swiping. Amr: a full "Project deep dives" section with sample test case and bug-report tables.
2. **Numbers as proof, above the fold.** Amr: 3+ years, 100+ test cases, 80+ scenarios, 6/6 tests passing. Marwan: 4+ years, 100+ users, 98% SLA, 30% less downtime, 40% faster reporting. Ahmed Sneed: 25+ projects, 10+ competitions, 1+ publication. Ghassan should do the same with real numbers (projects shipped, uptime, automations, users).
3. **Let the visitor try it.** Moaz publishes demo credentials for his live projects (PlayStation Session Manager: moaz / moaz2411; HORAS admin: admin@horas.com / horasstore123). That is far more convincing than a screenshot. For Ghassan: demo logins / live links for Servixa ERP, lifeOS, aws-cu.tech, Nizam, not just descriptions.
4. **Real product screenshots, not mockups.** Omar's HESN project shows 8 real screens (login, jobcard, invoice, treasury, shifts, inventory, HR, customer portal). Abdelrahman: "tap the dots or hover a phone to flip through real screens." Ghassan's rule already matches this: real screenshots or clean title cards, never fake AI photos.
5. **Service-first framing for clients, not just a CV.** mrabie.me organises by what the client gets (SaaS, store, dashboard, brand site, landing page) with timelines and FAQ. Ahmed Khaled: a 3-step "How we work together" (share idea, plan architecture, build and ship). Ghassan can frame his by outcome: cloud build, automation, AI agent, ERP — each with timeline, deliverables, and a contact step.

## Per-URL findings

### 1. https://ahmedgad.info
- Live. EN only.
- Title/hero: Ahmed Gad, Senior Flutter Developer. "I turn ideas and Figma files into fast, polished mobile products, from the first screen to the App Store and Google Play release."
- Sections: Trusted by, What I do (6 services), Selected work / case study, Experience, Toolbox, Contact ("Let's build your app", replies within 24h, Cairo, English & Arabic).
- Standout: one deep case study (Sport Oasis reels feed, native players, preload/cache) instead of a grid of shallow cards. Also notes Arabic RTL work.
- Flaw to avoid: no Arabic version of the site despite working in Arabic RTL; the case study is the only project given this depth.
- Tech shown: Flutter, Node.js/NestJS, Google Maps, native Android/iOS.

### 2. https://facebook.com/61597198495905
- Not a portfolio site. Social profile link, skipped per task rules.

### 3. https://amr20012020.github.io/AmrProtofollio/
- Live. EN only.
- Title/hero: Amr Ahmed, Software QA Engineer. "Hi, I'm Amr Ahmed. I find the bugs before your users do."
- Sections: stats strip, Skills (Testing / Automation / Tools / Methods), Work, Projects, Project deep dives, How I test (5 steps), Education, Contact / CV download.
- Standout: deep dives with a sample test case table and a bug-report template, plus quantified results (100+ cases, 80+ scenarios, 15+ defects, 6/6 passing). Proof of method, not just claims.
- Flaw to avoid: very long, text-heavy, no visuals of the actual products tested; the QA niche makes it read like a CV, not a showcase.
- Tech shown: Java, Selenium, TestNG, Maven, Postman, Jira, MySQL, JMeter, Allure.

### 4. https://mrabie.me
- Live. EN only.
- Title/hero: Mohamed Rabie, Freelance Web, E-Commerce & SaaS Developer. "Websites, stores & web apps — built from scratch and shipped."
- Sections: What I Build (6 service cards), Recent Work, Technology & Stack, Career & Experience, Testimonials, Common Questions (FAQ, 6 questions).
- Standout: client-facing FAQ that answers real objections (no Figma needed, timelines 1-3 / 3-6 weeks, payment via Upwork/Contra, timezone overlap). Very hireable framing.
- Flaw to avoid: Recent Work / Stack / Experience sections returned almost no project detail in the crawl, so the proof behind the service claims is thin.
- Tech shown: Astro, Next.js, React, Angular, Tailwind, GSAP, Node.js, Supabase, Firebase, PostgreSQL.

### 5. https://khaled-adel-portfolio.vercel.app/
- Live. EN only.
- Title/hero: Khaled Adel, Full Stack .NET Developer & Software Engineer. "Providing the best project experience."
- Sections: Tech Stack & Skills, Work Experience, Client Reviews, All projects, Contact.
- Standout: client reviews and a 5-star rating callout, plus named client company sites (Oman Space Solutions, Mada Al-Ruyah).
- Flaw to avoid: typo in the hero ("exprience"), generic stock-style framing, and a stray "Secure your data with end-to-end encryption" line that reads like template filler.
- Tech shown: ASP.NET Core, C#, Entity Framework, SQL Server, React, TypeScript, Tailwind.

### 6. https://portofolio-moaz.vercel.app/
- Live. EN only (site), but his projects are bilingual AR/EN with RTL.
- Title/hero: Moaz Mohamed, Front-End Developer. "Building fast, modern, and responsive web experiences with React, Next.js, and TypeScript." Status: ONLINE, Menoufia, Egypt, available worldwide.
- Sections: Mission statement, timeline / experience, Selected Projects, Technical Skills, Certificates (details redacted in crawl), Contact.
- Standout: live demo credentials published for each project, so a visitor can actually log in and try the PlayStation Session Manager and the HORAS stores. Also bilingual e-commerce (AR/EN RTL) as a project feature.
- Flaw to avoid: certificate names are masked/redacted (XXXXXXXXX), which looks broken; the HUD / terminal / "SYSTEM_LOG" styling is heavy and can read as gimmicky.
- Tech shown: React 19, Next.js 16, TypeScript, Tailwind, Prisma, PostgreSQL, NextAuth, next-intl.

### 7. https://drive.google.com/drive/folders/159loJHXrDO01SoHTZw3UrLYANAlogmMk
- Not a portfolio site. Google Drive folder, noted separately.

### 8. https://marwanelmallah.com
- Live. EN only (lists Arabic Native as a language, site itself is English).
- Title/hero: Marwan Elmallah, Senior Technical Support Engineer / Backend Developer, Dubai. "I build production-ready SaaS backends and keep enterprise systems running."
- Sections: About, Technical Skills (Backend, Databases, Cloud/DevOps, LMS/Moodle, IT/IoT, Networking), Experience (detailed, dated), Key Achievements, Projects, Contact.
- Standout: quantified achievements strip (4+ years, 100+ users, 98% SLA, 30% less downtime, 40% faster reporting, 15+ APIs in 2 weeks, 200+ installations) and very specific project write-ups (medical SaaS with RBAC/audit/SSE, finance SaaS with double-entry ledger, n8n Telegram bank bot).
- Flaw to avoid: extremely long, CV-like, almost no visuals in the crawl; the n8n Telegram bot is directly relevant to Ghassan but is buried near the bottom.
- Tech shown: Node.js, NestJS, Express, TypeScript, MySQL, MongoDB, Redis, AWS EC2/S3/IAM, Docker, Cloudflare WAF, n8n, Moodle, Supabase.

### 9. https://omarkhalidmahmmoud.github.io/
- Live. EN only, with one Arabic project name.
- Title/hero: Omar Khaled Mahmoud, AI & Software Engineer. Lead project HESN (حِصْن), with metrics (YOLOv8n, 85, 93%, -60%).
- Sections: projects (numbered 01-04), experience timeline, Software & Data / AI & Vision / Industrial Automation skill groups, Contact (WhatsApp, email, LinkedIn, GitHub).
- Standout: 8 real HESN screenshots (login, jobcard, invoice, treasury, shifts, inventory, HR, customer portal) — the strongest visual proof in this batch.
- Flaw to avoid: the crawl returned very little text, so the site leans almost entirely on images; without the screenshots the story is hard to follow, and there is no case-study narrative.
- Tech shown: Python, FastAPI, SQLite, PyTorch, YOLOv8, OpenCV, ONNX, Power BI.

### 10. https://abdelrahman-khaled-dev.vercel.app
- Live. EN only.
- Title/hero: Abdelrahman Khaled, Flutter Developer. Sections seen: Selected work ("Apps I've shipped"), UI explorations, Experience & training, Toolbox ("pubspec.yaml of me").
- Sections: Islamic, healthcare, e-commerce and real-time queue apps; ITI and DEPI tracks; B.Sc. Tanta University.
- Standout: interactive phone mockups — "Tap the dots or hover a phone to flip through real screens" — and the playful "pubspec.yaml of me" framing for the toolbox.
- Flaw to avoid: the crawl returned no hero headline text, so the first impression depends entirely on visuals; the page reads as a gallery, not a story.
- Tech shown: Flutter, Dart, Dio, Retrofit, MVVM, Cubit.

### 11. https://HusseinMohamed99.github.io
- Live. EN only (site), bilingual AR/EN apps as products.
- Title/hero: Hussein Mohamed, Flutter Developer & Mobile Engineer. "Flutter Developer & Mobile Engineer with 3+ years building production iOS & Android apps."
- Sections: Skills & Expertise (Core Platform, Architecture, Payments, Networking, CI/CD, Testing), Experience, Selected Work ("Projects I've shipped", 10 shipped + 1 coming soon), Certifications, Contact.
- Standout: production proof — live fintech app (Tuwaiq Pay, NearPay/HyperPay/Geidea, biometric auth, feature flags), plus bilingual Islamic app Refqa and fitness app 5X Fitness, with real detail on what was built. Mentored 50+ developers at GDSC.
- Flaw to avoid: long and dense, certifications section is mostly logos/initials in the crawl; the bilingual angle is in the apps, not the site.
- Tech shown: Flutter, Dart, Riverpod, BLoC, Clean Architecture, Dio, Supabase, Firebase, Fastlane, GitHub Actions.

### 12. https://a7medkhaled.a7medalqalawyi.workers.dev/
- Live. EN only.
- Title/hero: Ahmed Khaled, Flutter Developer. "Building Flutter apps that ship to the App Store and Google Play, and stay reliable after launch." 2+ years, 9 apps, Clean Architecture, BLoC, Firebase.
- Sections: Selected work (9 apps, most live), What I do (app dev, APIs, release/delivery), How we work together (3 steps), Technical skills, About, Contact (email / WhatsApp form).
- Standout: a clear 3-step client process (share idea, plan architecture, build and ship) and honest store status per app ("Android in testing" explained).
- Flaw to avoid: plain, template-like layout; no screenshots or case-study depth in the crawl, so the 9 apps are claimed rather than shown.
- Tech shown: Flutter, Dart, BLoC, Cubit, Firebase, Dio, Google Maps, Odoo, GitHub Actions, Fastlane.

### 13. https://eyadghonem.ghoneimai.com/
- Not readable. browser.open: "Page not found … page had no extractable content". Record as dead/unreadable, do not guess its content.

### 14. https://www.behance.net/18e90eaf
- Not a standalone portfolio site. Behance profile, noted separately.

### 15. https://hassanmaryani.com
- Blocked. browser.open returned "Unauthorized Access — The firewall on this server is blocking your connection." Record as not accessible via this crawl, not as dead.

### 16. https://viewstorm.me
- Live, but almost no text in the crawl. AR title: "VIEW STORM | معرض أعمالنا" (Our works gallery).
- Sections seen: only "VIEW STORM" and a WhatsApp chat button.
- Standout: Arabic-first title is rare in this batch, and the WhatsApp-first contact is practical for Egyptian clients.
- Flaw to avoid: the crawl shows almost nothing, so either the site is image/JS heavy or very thin; a portfolio that a crawler (and possibly a recruiter) cannot read is a risk.
- Language: Arabic title, rest unreadable from the crawl.

### 17. https://prolio-pi.vercel.app/
- Live. EN only.
- Title/hero: Prolio — AI Portfolio Builder for Developers. "Your Experience Deserves More Than a CV."
- Sections: 4 templates (Executive Showcase, Coral Developer, Monochrome Editorial, Clean Modern), How It Works (upload CV, AI parses, customise and publish), Why Prolio, live example, FAQ.
- Standout: as a *product* it is useful inspiration — 4 distinct templates, CV upload in Arabic or English, WhatsApp connect, draft isolation before publishing.
- Flaw to avoid: this is not a personal portfolio, it is a tool that makes portfolios; do not copy it as a portfolio. Its templates are also generic.
- Note: relevant to Ghassan only as a template/idea source, not as a peer portfolio.

### 18. https://Ahmed-sneed.vercel.app
- Live. EN only.
- Title/hero: Ahmed Sneed, AI Engineer. "AI Engineer • Systems that ship." 4+ years, 25+ projects, 10+ competitions, 1+ publication.
- Sections: About ("A future tech founder profile — built on research rigor"), Featured case-study grade projects, Gallery (certificates & moments), Contact ("Let's build something inevitable").
- Standout: "case-study grade projects … each project is built with a clear goal, measurable impact, and technical credibility" — the right framing, plus a gallery of certificates/moments as social proof.
- Flaw to avoid: the crawl ends on a "Loading… Wait a moment! Lazy Network.." state, suggesting lazy-loaded content that may not render for some visitors; the featured projects themselves returned no detail in the crawl.
- Tech shown: React, Node.js, Django, Power BI, Tableau, ML/NLP.

### 19. https://mohamedayman-polyvinchi.vercel.app/
- Unknown. browser.open fetch timed out. Do not call it dead; it was not checked.

### 20-55. Unattempted (429 rate limit)
- Listed in the top section. Not fetched, not judged. Do not treat as live or dead.
- One of them is malformed in the source file and was not fetched: `Https://Fayyad.tech`.

## What this means for Ghassan (from this batch only)
- No inspected competitor in this batch has a bilingual EN/AR portfolio site. An EN/AR switcher with real Arabic copy (not just a language line) is the easiest differentiator here.
- The bar in this batch is: one deep case study, quantified results, real screenshots, and a way to try the product. Ghassan already has the raw material (Servixa ERP, lifeOS, aws-cu.tech, Nizam, Hermes, automation / n8n / AI agents) — the gap is presenting each as a case study with numbers, screenshots, and a live/demo link, instead of a text list.
- Avoid: text-heavy CV-style pages, masked/redacted certificates, template filler lines, and JS-heavy pages that return almost no readable text.

## Batch 4 remainder - completed 2026-12-02

Remainder run: the 33 URLs listed as unattempted above, fetched one at a time with browser.open, 25 seconds between fetches, read-only. No 429 was hit in this run. No sign-in, like, comment, or purchase.

Remainder counts: 33 attempted. Live: 29 (27 personal portfolios, 1 Arabic blog, 1 eBillboard product). Dead / blocked / unreadable: 3 (Vercel protected, 2x page not found). Fetch-failed, unattempted: 1 (ibrahimhafez.pages.dev, unresolvable, not retried, not judged).
Bilingual / Arabic in the remainder: 1 Arabic-only full portfolio (ibrahimfares.dev), 1 bilingual portfolio (sadek-codebase-web.vercel.app/en), 1 Arabic-only blog (eltabarani.com). No other full EN/AR switcher in the remainder.

### Top 5 patterns in the remainder

1. **Numbers per project, not just totals.** Ibrahim Fares gives a number for every project (5 warehouses / 25 daily users, 8 companies / 13,000+ employees, 8 schools / 8,300 students). Abdelhadi Shams gives before/after per page (homepage media 23,901 KB to 462 KB, home 6.1s to 1.7s). Omar Shawkey leads with 500K+ downloads. Sadek gives a % improvement per role. Ghassan should put a number on every project, not only a totals strip.
2. **Client process plus a post-delivery promise.** Ibrahim: 4 steps (Understand, Plan, Build, Deliver), written agreement on price and deadline, weekly progress, 2 months free fixes after delivery, optional monthly maintenance. Mazin: FAQ covering deposit/milestones, NDA, free support window. Mohammed Ali: 6 steps (Discover to Validate). Sadek: scarcity, "room for one or two new projects this quarter". Ghassan can copy the promise, not just the steps.
3. **Arabic-first as a product, rarely as a site.** Most EN sites in this remainder sell Arabic-first or bilingual AR/EN apps (Ahmed Hytham, Abd El-Rhman, Mohamad Khodr, Omar Shawkey, Arqam, Youssef Mohamed). Only Ibrahim Fares is an Arabic-first site and only Sadek is multilingual. The site-language gap is still open for Ghassan.
4. **A framing device instead of a generic grid.** Y0ussef: portfolio as a live ecosystem (agency + hardware market). Abdelhadi: work placed by distance from his desk in Beirut (11,804 km, 10,766 km, 1,487 km, 0 km). Arqam: Acts II-V, coordinates, architecture as an interactive 3D trace. Bishoy: sections named as rooms (Design Lab, Editing Room). A single framing device makes a site memorable.
5. **Empty shells and fake proof are common.** Six live sites return almost no readable text (Makarios, Mo Morshedy, Ahmed Ali Ghazy stuck on "LOADING PORTFOLIO", Mohamed Atallah name and phone only, Bishoy headings only, Ahmed Hossam empty sections). Islam Misbah still ships "Project Title / Project description here..." as a placeholder. Abdulrahman Mustafa claims "Google Inc 2020/2022/Now" with identical copy-pasted text and identical testimonials repeated 4 times. Ghassan must not ship placeholders or invented employers.

### Per-URL findings, remainder

### 20. https://portfolio-cxjk10197-abnselim123-9718s-projects.vercel.app/
- Blocked. Vercel "Protected Deployment – Login" page only. Not readable, do not call it dead.

### 21. https://eltabarani.com/
- Live. Arabic-only blog, not a personal portfolio.
- Title/hero: مقالات برمجة بالعربية وملخصات تعليمية | مدونة الطبراني (Programming articles in Arabic).
- Sections: article categories with counts (12 basics, 7 OOP, 7 data structures, 4 API, 4 Git, 5 advanced databases), latest articles dated Nov 2026.
- Standout: Arabic content depth with counts per category, and fresh dates (29 Nov 2026). A blog as proof of teaching.
- Flaw to avoid: no About, projects, or hire-me path visible in the crawl; a blog alone is not a portfolio.

### 22. https://ahmedmobileportfolio.pages.dev/
- Live. EN only.
- Title/hero: Ahmed Hytham, Mobile Developer. Experience timeline (Flutter freelancer, Ithraa Al-Dammam real estate in Saudi, IT support for 100+ users).
- Sections: Experience, Skills and Tools, 6 numbered Projects with covers, Contact.
- Standout: numbered projects with a workflow per project (Ithraa: OTP auth, FCM, geolocation, bilingual AR/EN, live on both stores; Sallahha field-service: request to assign to offline job with proof; Cyphy Plus: ESP32 encrypted chat with a cryptanalysis tool). Live Project links to GitHub.
- Flaw to avoid: no hero headline in the crawl, no stats strip, contact section is thin.
- Tech shown: Flutter, Dart, Kotlin, BLoC/Cubit, Firebase, Supabase, Riverpod, Drift/SQLite.

### 23. https://my-portfolio-rose-psi-90.vercel.app/
- Live. EN only.
- Title/hero: Yousef Ebraheem, Frontend Developer, Angular Specialist. 1+ year, Route Academy graduate, Assiut University.
- Sections: Tech Stack with % bars (HTML 95%, Angular 90%, Tailwind 92%), stats (1+ years, 5+ projects, 15+ technologies, 100% passion), Featured Projects, Contact.
- Standout: skill % bars make the level concrete at a glance.
- Flaw to avoid: Featured Projects returned no project names or detail in the crawl, so the proof behind the % bars is missing; "100% passion" is filler. Skill %s are unverifiable.
- Tech shown: Angular, React, TypeScript, Tailwind, Bootstrap, RxJS, Sass.

### 24. https://mhamdrustom-portfolio.vercel.app/
- Live. EN only.
- Title/hero: Mohammed Ali, Design Engineer. "I Design, Build, and Bring Digital Products to Life." Available for new opportunities.
- Sections: About, Design Philosophy, Skills and Capabilities, Design Impact, Experience (5 roles), 6-step process (Discover, Define, Design, Build, Integrate, Validate), Selected Works, Certificates, Testimonials, Contact.
- Standout: the 6-step process plus Selected Works with Arabic-first products, each with Role and Focus and a live link: Hadirny (حضرني, QR attendance), Wassel (وصّل, rides and delivery, rider + captain apps, InstaPay), Tjar (live e-commerce on Google Play), YAQEEN (Quran/prayer), EYLAF Academy (Arabic education platform).
- Flaw to avoid: Design Impact, Certificates and Testimonials sections returned no content in the crawl, and no numbers are given for any project.
- Tech shown: Figma, Flutter, REST APIs, AI-assisted coding.

### 25. https://portfolio-coral-delta-y9plr0y4x6.vercel.app/
- Live, but almost no text. EN only.
- Title/hero: Makarios Fared, Flutter Developer. Nothing else extractable in the crawl.
- Standout: none visible.
- Flaw to avoid: a JS-heavy site that returns only a name and title to a crawler (and possibly to a recruiter) is effectively empty.

### 26. https://ibrahimhafez.pages.dev/
- Unattempted. browser.open failed: "requires a resolvable public HTTP(S) URL", no HTTP status. Not retried per tool instruction. Do not treat as live or dead.

### 27. https://abdelrhman-youssef01.github.io/PORTFOLIO_DIGITAL_MARKETING/
- Live. EN only.
- Title/hero: Abdelrhman Yousef, paid ads on Facebook and Instagram. "Reach the right audience and turn views into real conversations, while keeping the cost of every result as low as possible."
- Sections: What I do (campaign objectives, ad-set testing, budgets, cost per result), Results snapshot (Oct 17 – Nov 15, 2026).
- Standout: cost-per-result proof, the strongest proof format for a marketer: 10 ad sets in 30 days, best ad set 232 messaging conversations at about EGP 4.85 each, second best 123 at EGP 6.67 each, about 17K impressions per ad set.
- Flaw to avoid: extremely thin, 21 lines total; no campaigns, screenshots, client names, or contact in the crawl.

### 28. https://www.mazinpromax.online/
- Live. EN only.
- Title/hero: Mazin Mohamed, Web Developer. "Web developer building websites, apps, and digital tools for businesses." Available for new projects.
- Sections: What I Do (4 numbered services), Projects, About, Skills and Technologies, How I Work (4 steps: Discover, Plan and design, Build, Deliver and support), FAQ, Contact (email, responds within 24h).
- Standout: the FAQ answers real client objections: timeline (landing page days, platform weeks), stack, auditing existing React/Firebase projects, deposit with balance on delivery or milestones, free support window for bug fixes, NDA and written agreement.
- Flaw to avoid: Projects section returned no project names or detail in the crawl, and the stats labels ("Projects built", "Core technologies") have no numbers.
- Tech shown: React, Next.js, TypeScript, Tailwind, Node.js, Express, Firebase, Flutter.

### 29. https://mohammedhedaya.vercel.app/
- Live. EN only.
- Title/hero: Mohammed Hedaya, Mobile Application Developer. "Turning ideas into powerful mobile experiences." Open to Senior / Lead mobile roles. Flutter Engineer at CTIT, Egypt, remote.
- Sections: About as code (class MohammedHedaya extends Engineer, role, location, stack, principles: Clean Architecture, BLoC/Cubit, "Test before you ship"), GitHub link.
- Standout: the code-as-profile framing is memorable and on-brand for a Flutter engineer; senior/lead positioning is explicit.
- Flaw to avoid: the crawl shows no project names or store listings despite the text referring to "the store listings above"; no stats, no contact details in the crawl.
- Tech shown: Flutter, Dart, Kotlin, Firebase, WebRTC, Odoo.

### 30. https://abd-el-rhman-portfolio.pages.dev/
- Live. EN only.
- Title/hero: Abd El-Rhman, Flutter Developer, Egypt. "Building Mobile Apps That Feel Effortless."
- Sections: Selected Projects (7), Technical Expertise (5 numbered areas, each linked to "See in the case study"), About and Experience, Contact.
- Standout: 7 projects with category, specific contribution, and real Arabic UI screenshots (2Deal Community feed/comments in Arabic): led Solix solar app from the ground up and delegated to another developer; migrated Gader chat from Firebase to REST APIs and Pusher; built E-State approval/interest/purchasing modules; Deraman beauty booking, QSocial calendar sync, Al-Hafiz and Iqraa Quran learning apps.
- Flaw to avoid: the same tech tag list is repeated verbatim on almost every project; no numbers, results, or live/store links in the crawl.
- Tech shown: Flutter, Dart, BLoC/Cubit, MVVM, REST APIs, Dio, pagination, image caching.

### 31. https://Y0ussef.com/
- Live. EN only.
- Title/hero: Youssef Mahmoud Abdelgawad, Full-Stack and Solutions Architect. "Ecosystem & Live Ventures."
- Sections: Ecosystem and Live Ventures (Y0 Tech Solutions agency, Y0 Hardware Market with Arabic-first checkout), Core Technical Pillars (full-stack, Flutter, AI/LLM workflows, smart systems/IoT), Engineering Milestones (2019+ infrastructure, 2022+ enterprise apps, 2024+ Flutter and AI, 2026 ecosystem expansion), Tech Stack in Motion.
- Standout: portfolio as an ecosystem, not a CV: two live ventures under one brand, plus AI/RAG and IoT/MQTT as pillars. The milestone timeline shows a path, not just a job list.
- Flaw to avoid: no project case studies, no numbers, no contact or pricing in the crawl; crawl was 15 days old at fetch time.
- Tech shown: Next.js 16, React 19, TypeScript, Flutter, Node.js, Supabase, PostgreSQL, MySQL, MQTT, Docker.

### 32. https://sadek-codebase-web.vercel.app/en
- Live. Bilingual (this is the /en route; the site itself is a multilingual full-stack portfolio and CMS).
- Title/hero: Ahmed Sadek, Full-Stack Developer, Next.js, React and NestJS. "Frontend Developer with 3+ years building scalable, accessible, high-performance web applications." Available for new projects.
- Sections: Companies worked with, About with numbers (3+ years, 12+ projects, 6 companies, 32 technologies), What I Do, Experience (5 dated roles with % improvements), Selected Work, Teaching, How I Work (Discover, Design, Build, Launch), Contact (email, phone, WhatsApp, LinkedIn, GitHub, CV).
- Standout: quantified impact everywhere: page load down up to 40%, accessibility 95+, 10,000+ active users, loading speeds up 35%, code duplication down 25%, course completion up 15%. Teaching section with Arabic course titles (رياكت REACT JS 2025, NEXTJS 15 بالعربي). Scarcity close: "room for one or two new projects this quarter", reply within 24 hours. Clients include Digital Car (Saudi automotive SaaS), Labbani (Saudi restaurant chain), Future of Egypt.
- Flaw to avoid: very long, hero content is duplicated at the bottom of the crawl, and all three Selected Work projects are tagged with the same wrong category ("SaaS & Automotive eCommerce").
- Tech shown: React, Next.js, TypeScript, Node.js, Express, NestJS, PostgreSQL, Turborepo, Prisma.

### 33. https://ibrahimfares.dev/
- Live. Arabic-only, RTL. This is the one full Arabic portfolio site in batch 4.
- Title/hero: إبراهيم فارس، مطوّر أنظمة ويب. "أحوّل فكرتك إلى نظام يعمل فعلًا" (I turn your idea into a system that actually works). "I build the whole system for you, from idea to launch, and stay with you after delivery."
- Sections: hero stats (5 warehouses on one system, 13,000+ employees on Elite, 17,000+ students on two education platforms, 5 restaurants on WebPoint), Selected Work (6 projects), Other Work, What can I build for you, How we work together (4 steps), Tools, About.
- Standout: a number on every project, plus the author's actual role per project: warehouse system (5 warehouses, 25 daily users, built whole system), Elite employee benefits (8 companies, 13,000+ employees, lead frontend), Smart Control admin (22 dashboard users, 100+ gifts), Ertiqaa Academy (8 schools, 8,300+ students), Haya Academy (13 schools, 8,900+ students), bilingual AR/EN real-estate platform (built in 3 weeks). Process promises a written agreement on price and deadline, weekly progress, and 2 months free fixes after delivery plus optional monthly maintenance. "Read the story" links per project.
- Flaw to avoid: no English version visible, no live links or screenshots in the crawl, and the Tools section is thin ("I choose the right tool for each project").
- Language: Arabic only, RTL. Languages listed: Arabic, English.

### 34. https://portfolio-mauve-five-9fkcjvdel8.vercel.app/
- Dead. browser.open: "Page not found … page had no extractable content". Do not guess its content.

### 35. https://3laa.site/
- Live. EN only.
- Title/hero: Alaa Saber, AI / Robotics / Code / Community. "Ideas. Made real." AI student at Horus University, full-stack developer, founder of BuildX HUE (student robotics, embedded systems and AI community).
- Sections: Selected work, Recent updates, Full biography, Press kit link.
- Standout: competition placings with honest scope (ReGround 1st place in internal university qualifiers; Horus Solver 3rd place in university AI competition; Pocket Rocket participation in Robotiada Egypt 2026, no placing claimed), dated Recent updates (Nov 2026 ROBOTEX booth, Oct 2026 Arduino workshop), and a press kit link, which is rare in this batch. Projects include a bilingual clinic website (Dr. Awad, appointment booking) and a custom 3D printer build.
- Flaw to avoid: projects are mostly concepts and student work, no client work, and no services or contact in the crawl.
- Tech shown: AI, robotics, embedded systems, full-stack web.

### 36. https://www.youssefmohamed.dev/
- Live. EN only.
- Title/hero: Youssef Mohamed, Flutter Developer, App and Website Design. "Engineering scalable systems & Flutter apps." Available for new projects. 3+ years, 20+ projects, 5 countries.
- Sections: stats strip, Career Journey timeline, Mobile and Mac Apps, Education (B.Sc. IT, EELU / Ain Shams, GPA 3.6/4.0, 2022-2026), Web Projects, Services and Articles, Contact (phone shown).
- Standout: career timeline with named clients and countries (Shary Real Estate, Paris agency High Level Media Solutions, US digital solutions company, Remah Digital in Saudi, Abdulaziz Group in Oman), and an interactive app showcase ("Explore real screens … inside devices you can swipe through, not a wall of static screenshots"). Best project: Meen Amalha, an Egyptian Arabic party crime game, live on App Store and Google Play, 9 cases with 4 solutions each, online rooms and room chat, one-phone offline mode; he built the Flutter app and the game server.
- Flaw to avoid: Web Projects section returned no named projects in the crawl, and Services and Articles is thin.
- Tech shown: Flutter, Dart, NestJS, PostgreSQL, Socket.IO, Firebase, Next.js, React, Node.js, Supabase.

### 37. https://mo-morshedy-2mw1.vercel.app/
- Live, but almost no text. EN only.
- Title/hero: Mo Morshedy, Front-End Developer, Next.js. "A passionate Front-end React Developer, looking to leverage my experience…"
- Sections seen: Download CV, Contact me (WhatsApp).
- Standout: none visible.
- Flaw to avoid: essentially an empty shell; the letter-spaced hero text in the crawl suggests an animation that hides the content from text extraction.

### 38. https://abdelhadishams.com/
- Live. EN only.
- Title/hero: Abdelhadi Shams, Full-Stack Developer in Beirut. "I design and build fast, well-found websites and web apps for clients around the world, from my desk in Beirut." Full-time at Chipa Tech EAS, Paraguay.
- Sections: Work (4 projects, each placed in its city with distance from his desk), "Faster pages, found by search" (a deep performance/SEO case study), About, Experience and education.
- Standout: the best site in this remainder. Work is framed by distance: Pop, Asunción 11,804 km (social dinner club, EN/ES, Auth.js, Stripe, GSAP); Solvo, São Paulo 10,766 km (cross-border payments, EN/ES/PT marketing site); lkwjd, Riyadh 1,487 km (business software review site, ZATCA e-invoicing, GOSI); The PMax Team, Beirut 0 km (marketing agency, plus a free Marketing Performance Tracker). Then a full case study on Hackers Academy: homepage media at first paint 23,901 KB to 462 KB, /login 1,637 KB to 31 KB, home server response 6.1s to 1.7s, courses 3.1s to 1.2s, with the exact fixes (lazy video, WebP, 301 redirects for about 120 backlinks, sitemap cleanup, server-rendered course list, alt text, canonical tags). About notes Arabic native, English full professional proficiency.
- Flaw to avoid: only 4 projects, no contact or pricing in the crawl, and no Arabic version of the site itself.
- Tech shown: Next.js 16, React, TypeScript, Node.js, PostgreSQL, Auth.js, Stripe, GSAP, Lenis, Docker, Nuxt 3.

### 39. https://abdilrhnanmostafa.github.io/abdilrhman/
- Live. EN only, with Arabic project names.
- Title/hero: Abdulrahman Mustafa, Creative Developer and Designer. "Creativity Is My Passion."
- Sections: Projects (3 Android apps), Work Experience, What I Offer, Skills and Tools, Testimonials, Contact.
- Standout: 3 Android apps with APK download links: الدوحة المحمدية Islamic Adhkar app (morning/evening adhkar, daily sunnah, faith levels, live streaming, calm green and gold interface), WASL social network (private chats, voice rooms, stories, reels, neon dark design), عم رجب restaurant ordering app.
- Flaw to avoid: do not copy the Experience or Testimonials sections. Experience claims "Google Inc 2020 / 2022 / Now" with identical copy-pasted descriptions for every role, and the same testimonial text is repeated 4 times. That is invented/template proof, and it destroys trust.
- Tech shown: HTML, CSS, JavaScript, React, TypeScript, Node.js, Next.js, PHP, Figma, After Effects.

### 40. https://arqamrashed.com/
- Live. EN only, Arabic name in the title.
- Title/hero: Arqam Rashed (أرقم راشد), Full-Stack Developer in Luxor, Egypt. Coordinates 25.6872 N, 32.6396 E. "I architect the infrastructure, the interfaces, and the core systems behind them."
- Sections: Act II Selected Work ("Built to hold"), Act III System Architecture ("Every layer owned"), Act IV Availability, Act V Project Scoping and Inquiry.
- Standout: the most theatrical site in this remainder, and it works: a 3-project horizontal showcase (Tawfeek Tours tourism platform with multi-currency USD/EGP/EUR and WhatsApp inquiry, Arko Click native Windows automation in Rust with bilingual RTL interface and SHA-256 verified auto-updates, RT Supplements retail system with a built-in demo mode on simulated records), an interactive architecture section that traces a request from browser to database ("The stack is not a list of logos. It is the path a request takes"), and a project-scoping inquiry form (system domain, constraints, timeline) plus WhatsApp.
- Flaw to avoid: only 3 projects, heavy WebGL/60fps theatrics can hide content, and no numbers or users are given for any project.
- Tech shown: Next.js, Astro, Sanity CMS, TypeScript, Tailwind, Flutter, Dart, Python, PostgreSQL, Supabase, Rust, Win32, Three.js, Cloudflare.

### 41. https://portfolio-islam-misbah.vercel.app/
- Live. EN only.
- Title/hero: Islam Misbah, Front-End Developer. "Responsive code for beautiful designs."
- Sections: About, Skills (HTML5, CSS3, JavaScript ES6+, React, TypeScript, UI/UX, APIs and REST, Git), Why Choose Me (on-time delivery, clear communication, attention to detail, flexible revisions), Selected Projects, Contact (email and phone shown).
- Standout: Why Choose Me is client-friendly and specific about revisions and communication.
- Flaw to avoid: Selected Projects still ships a literal placeholder: "Project Title / Project description here...". Never ship a template placeholder as a portfolio.
- Tech shown: HTML, CSS, JavaScript, React, TypeScript, Figma.

### 42. https://ahmed-ali-ghazy.vercel.app/
- Live, but unreadable. EN (title only).
- Title: "me". The crawl shows only "LOADING PORTFOLIO" with a loading animation and a live-chatbot image.
- Standout: none visible.
- Flaw to avoid: a portfolio stuck on its loading screen is worse than a plain page; if the JS does not run, there is no portfolio at all.

### 43. https://omarshawkey13.github.io/portfolio/
- Live. EN only.
- Title/hero: Omar Shawkey, Flutter Developer and Mobile Application Engineer, Cairo. "Flutter apps for real users. Engineered end to end." 500K+ Google Play downloads, 3 published applications, pub.dev open-source package author.
- Sections: Selected projects (11 numbered), Engineering Philosophy, Technical Toolkit (6 groups), Education, Contact.
- Standout: 11 projects, each with Technical highlights: RCKeyboard (multilingual Android keyboard, 500K+ downloads, custom IME, SQLite dictionaries, Google Play Billing), Wallune and Wallix wallpaper apps, Neltaqi (Arabic-first social platform, in development, honestly labelled), Piko real-time messaging (typing indicators, presence, optimistic updates), Noryn Launcher (EN/AR search, Material 3), context_menu_android (published pub.dev package, nested submenus, backdrop blur), plus Checkmate Elite, Ripple, Pulse, Vibe. Also a cost note worth stealing: Wallune migrated content delivery from AWS to a cost-efficient GitHub-hosted static JSON architecture. Languages: Arabic (Native), English (Professional Working Proficiency).
- Flaw to avoid: very long, no case-study narrative beyond the highlights, and no contact or pricing in the crawl.
- Tech shown: Flutter, Dart, Kotlin, Java, Jetpack Compose, BLoC/Cubit, Firebase, Supabase, PostgreSQL, SQLite, REST APIs.

### 44. https://rashads-web-dev.vercel.app/
- Live. EN only.
- Title/hero: Rashad's Web Dev, High-Craft Frontend Engineer and UI Architect. "Engineering websites with care and technical rigor." Phone shown.
- Sections: value props (Clean Code and AI Implementation, Modern Backend Specs, Custom Design Systems, Fast Real-World Loading), Technologies (6 groups of 6), What you can expect, Feedback from teams, Contact.
- Standout: testimonials tied to business outcomes, not praise: DashLib school (live inventory across 3 branches, parents see stock before reserving pickup), DEVANA Clinic (age-based treatment journeys, journal brings real inquiries every week), ClioStones export (5 languages, application catalogs, packing-and-loading pages, inquiries arrive pre-qualified). Performance claims: under 1.2s load time, sub-second LCP and INP, zero layout shift. Service tiers are mentioned ("see it in the service tiers", "shows up in week one").
- Flaw to avoid: no Projects section and no project names in the crawl, and no tier prices despite linking to the tiers; the stack list is very long.
- Tech shown: Next.js, React, TypeScript, Tailwind, Supabase, Convex, Clerk, Cloudflare R2, CSS scroll-driven animations.

### 45. https://ahmed-platform-ap.vercel.app/
- Live. EN only.
- Title/hero: Ahmed's Platform. Full-Stack Developer, Instructor, Builder. "Full-Stack Engineer with hands-on experience across React.js, Next.js, Node.js, Express.js, and MongoDB." Trained 200+ students in full-stack development and AI-powered workflows. 5+ years building products.
- Sections: Services, Skills, Achievements (Coursera/IBM certificates with credential links), Latest articles, Contact.
- Standout: instructor proof (200+ students trained) plus verifiable certificate links.
- Flaw to avoid: every skill is 90-100% (Node.js 100%, Express 100%, Python 100%, TypeScript 100%, JavaScript 100%, CSS 100%, HTML 100%), which is not credible; Services section returned no content, there are no projects at all in the crawl, and the only article is "Welcome To Ahmed's Platfrom" (typo in the title).
- Tech shown: React, Next.js, Node.js, Express, MongoDB, Flutter, Dart, PostgreSQL, MSSQL, Python, Vue, C++.

### 46. https://mahmadatllah7-boop.github.io/portfolio-M/
- Live, but almost no text. EN only.
- Title/hero: Eng. Mohamed Atallah. Only a phone number is shown besides the name.
- Standout: none visible.
- Flaw to avoid: a portfolio with only a name and a phone number is not a portfolio.

### 47. https://mohamadkhodr.com/
- Live. EN only.
- Title/hero: Mohamad Khodr, Freelance Mobile and Full-Stack Engineer, Lebanon. Remote, freelance and full-time. 9 apps shipped to the stores, about 400 companies on a platform he maintains, 3 years professional experience. Ctrl+K opens a terminal.
- Sections: Featured project (MindBridge), Some fixes, How I work, What a release looks like, Templates to resell, Skills, Get in touch.
- Standout: two ideas worth stealing. First, release-process transparency: "What a release looks like" shows Release 2.4.0 in progress with the App Store checklist (signed, TestFlight, App Review, phased release) and Google Play checklist (bundle, internal testing, review, staged rollout), release notes in every store language, privacy answers up to date, crash reports watched. Second, Templates to resell: build a template once, make design a layer, train the client's team, sell it again and again, with a super admin that toggles features per site (or on every site at once) without a redeploy, with a live demo. Featured project MindBridge is a tutoring marketplace (iOS, Android, web, verified tutors, paid 1:1 lessons, live video, Stripe and Whish payments, Arabic app RTL) built as sole engineer.
- Flaw to avoid: "Some fixes" section returned no content, the template demo was still loading in the crawl, and only 1 project is detailed.
- Tech shown: React Native, Swift/SwiftUI, Kotlin, TypeScript, React, Vue/Nuxt, NestJS, Node.js, Django, PostgreSQL, MongoDB, Redis, Firebase, Docker, AWS, Cloudflare, Fastlane, Playwright, Sentry.

### 48. https://moh9180812-cyber.github.io/My_Portfolio_Project/
- Live. EN only.
- Title/hero: Mohamed Osama, Front-End Developer. 19 years old, Faculty of Science, Mansoura University, Statistics and Computer Science. "I started my journey with HTML and CSS, and I'm currently learning JavaScript, with the goal of becoming a professional full-stack developer."
- Sections: About, Skills with % bars, Projects (13, filterable: All, Websites, UI Clones, Landing Pages, Platforms), Contact.
- Standout: honest skill percentages (Frontend 95%, React/Tailwind 45%, Backend and Databases 5%, Design 65%, Tools 80%) are credible for a beginner, and there is 1 real client site among the clones: Al-Khudairi Decor, a decoration and painting company website.
- Flaw to avoid: most projects are tutorials and clones (Leon landing, Boulder, sign-in page, two to-do lists, YouTube clone, sign-up page) with near-identical descriptions, and typos throughout ("Desgin", "opportunties", "Active Verion").
- Tech shown: HTML, CSS, JavaScript, React, Tailwind, Git, GitHub, Figma, Node.js, MongoDB.

### 49. https://bishoy-adly.vercel.app/
- Live, but only headings in the crawl. EN only.
- Title/hero: Bishoy Adly Youssef, Full-Stack Marketer and Creative Specialist. "From Idea to Impact."
- Sections seen: 01 The Strategic Mind, 02 The Design Lab, 03 Through My Lens, 04 The Editing Room, 05 Behind The Numbers, 06 The AI Playground, 07 The Proof Of Work. One diagram: Think, Create, Shoot, Edit, Grow.
- Standout: section naming as rooms, and the creative system pipeline (Think to Create to Shoot to Edit to Grow) is a memorable framing device.
- Flaw to avoid: no text content, numbers, or work detail in the crawl; a visual-heavy site that a crawler cannot read.

### 50. https://my-new-portfolio-rho-gules.vercel.app/
- Live. EN only.
- Title/hero: Ahmed Hossam, Frontend and Next.js Developer, Alexandria, Egypt. 24 years old, Faculty of Computer and Information Science, 2023-2027. Available for work.
- Sections: About, Skills, Work Experience, Projects, Get In Touch (contact form).
- Standout: none visible; the About facts (age, city, university, dates) are clear.
- Flaw to avoid: Skills, Work Experience, and Projects are headings with no items in the crawl, and the stats labels (Projects completed, Active projects, Happy clients, Years of experience) have no numbers. A shell with no proof.

### 51. https://osama.osamaoriginal77.workers.dev/
- Dead. browser.open: "Page not found … page had no extractable content". Do not guess its content.

### 52. https://startup27.rockaidev.com/
- Live. Not a personal portfolio.
- Title/hero: Egyptian Startups and Brands, Startups eBillboard. "Drag to explore. Click a square to select it." Available / Selected / Reserved.
- Standout: as a *product* it is an idea worth noting: an online advertising board for Egyptian startups and brands, buy a square for your logo and website or social link, get a placement card and a direct link to share. Price: 55 EGP.
- Flaw to avoid: this is not a portfolio, do not judge it as one. Its value for Ghassan is only as a product idea, not as a peer site.

## What this means for Ghassan (from the remainder only)
- The Arabic gap is still open. Only Ibrahim Fares has a full Arabic site and only Sadek has a multilingual site. Ghassan's EN/AR switcher would still be the first in most of this batch.
- The best proof in this remainder is a before/after number (Abdelhadi), a per-project user count (Ibrahim), a download count (Omar, 500K+), or a cost per result (Abdelrhman, EGP 4.85 per conversation). Pick one number per Ghassan project and lead with it.
- Steal the process-plus-promise: Ibrahim's 2 months free fixes, Mazin's deposit/milestones and NDA, Sadek's "1 or 2 new projects this quarter", Mohamad Khodr's release checklist. Ghassan already has the work; the missing piece is the client-facing promise around it.
- Avoid the remainder's common failures: JS-heavy pages with no readable text, empty sections, placeholder project text, 100% skill bars, and invented employers.
