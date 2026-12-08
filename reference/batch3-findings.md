# Batch 3 findings — 55 URLs from batch3.txt

Checked 2026-12-02, read-only via browser.open, one URL at a time (parallel fetches hit a 429 rate limit twice; waited 90s and continued singly).

## Top line

- **Total URLs:** 55
- **Live pages:** 40
  - Personal / agency / studio portfolio sites live: 38
  - Plus 1 Behance profile (live) and 1 live product site (5argny, a directory of outings, not a personal portfolio)
- **Dead / blocked / broken:** 11
  - No extractable content: eslam-portfolio-gray, mohamed-ragab, portfolio-rosy-six, ali-hasan, mohamina-gules, mohamed3sman (6)
  - DNS dead: eng-alhassan.com (1)
  - HTTP 403 blocked: mahmoudnofaal.runasp.net, youssef.cutlyx.com (2)
  - Not a public site: localhost:25786 (1)
  - Error page, not a portfolio: app.hyv.me/waitlist (Hyv "took a wrong turn") (1)
- **Skipped as pure social/contact:** 3 — 2x YouTube channels, 1x wa.me link
- **Live but not a portfolio:** 1 — gdevelop.io game template ("3d wall sliding")
- **Arabic / bilingual:** 7 with substantive Arabic content, plus 2 more with an Arabic name/title only. The other live sites are English only.
  - Arabic-only RTL: elshemy.me, tomdev-understory.pages.dev/site
  - Arabic-first, with an English version: mahmoudgebril.dev/ar
  - Bilingual on the same page: seif4d.com, ahmedsingap.com, Kodmora.com, mohamed-emad-astro.vercel.app
  - Arabic name/title only: karim-portfolio-ten-ecru.vercel.app, omar-khaled.vercel.app
  - English-only but mentions Arabic: abanoubessam.com (services "in Arabic or English"), heshamorabi.com ("Arabic is native; English is professional"), assemabudeif.com (offline-first systems "for Arabic-speaking businesses")

## Top 5 creative patterns in this batch

1. **Proof first, with numbers, not adjectives.** Conversion 1.4% to 5.6% (Ahmed Saad), 90% stock-discrepancy reduction after go-live (Hesham Orabi), 2,000+ users and 100+ daily orders with zero paid ads (Kodmora / WANNA), 1st place nationwide in DEPI (Ahmed Singap), Odoo rollout for 50+ users across 4 subsidiaries (Hesham). Ghassan should do the same: Servixa ERP users, AWS cost saved, n8n hours saved, lifeOS / Hermes in production.
2. **Interactive mechanics instead of a static grid.** Drag-to-explore "Skills Constellation" (Mohamed Mahmoud), "Skill Galaxy" with XP bars and Legend/Master ranks (Omar Habib), click-to-flip polaroid project cards plus draggable laptop stickers (Ibrahim Omran), a whole portfolio presented as a desktop computer you sit at and open apps on (Ahmed Taha), and a hero that is a live API response `GET /v1/me` returning JSON (Abanoub Essam).
3. **Process as a sales section.** A named 5-step path (Contact, Quote, Development, Delivery, Support — Mohamed Abdo), Discover / Design / Build / Ship / Grow with week ranges (Kodmora), a 4-step Explore / Build / Iterate / Scale loop (Seif4D), and a free offer to lower the barrier: free CRO review or free demo (Mahmoud Gebril). This is the closest thing to a "how I work" page Ghassan's terminal site lacks.
4. **Arabic as a real differentiator, not a translated afterthought.** "Bilingual with real RTL, by default" and "Arabic is native, not translated" (Kodmora); a full Arabic RTL site with real store screenshots, clear pricing in local currency and 50% to start (Mahmoud Gebril); an Arabic-only catalogue of business systems with live demos, testimonials and a long FAQ that answers pricing, payment and delivery before the visitor asks (Elshemy).
5. **Case-study structure: Problem > What I built > Stack > Result.** Kodmora (GitTree, WANNA), Hesham Orabi (each Odoo delivery: scope, users, branches, measured result), Ahmed Singap (Walaa Plus, StockScan: features, roles, stack, deployment), Assem Abu Deif (offline-first ERP/POS for Arabic businesses). A project card with a name and three tags is the weak version of this.

## Best 5 in this batch

1. **Kodmora.com** — best overall. Bilingual by design, real case studies with numbers, process with timelines, FAQ, "Arabic is native, not translated".
2. **mohamedmahmoud.space** — most creative. "Skills Constellation" drag-to-explore, journey timeline 2022-present, one featured case study (Basic Diet ops dashboard) told as a story.
3. **abanoubessam.com** — closest model for Ghassan's AI/cloud angle. API-response hero, LLM pipeline diagram (scanned PDF > OCR > extract and cite > human review), evaluation against gold answers, production plumbing (Pub/Sub, idempotent jobs).
4. **mahmoudgebril.dev/ar** — best Arabic model. Full RTL, real mobile screenshots, free CRO review / free demo, clear 3-step process, price and 50% deposit stated upfront.
5. **ibrahim-omran.github.io** — most playful and memorable. Flip polaroids for 7 shipped apps, draggable laptop stickers for the stack, pinned certificates, languages stated plainly (Arabic native, English intermediate).

Honourable mention: **seif4d.com** (positioning: "More than a portfolio. A mindset." plus FAQ) and **ahmedtaha.me** (desktop-as-portfolio idea, but very thin content on the fetched page).

---

## Per-URL findings

### 1. https://mohamedmahmoud.space/
- **Live.** EN only. Hero: "I build complete web products — expressive interfaces, Laravel and Express APIs, and the databases behind them."
- Sections: Interfaces & interaction / Systems & intelligence, About ("A creative mind. An engineering mindset."), Skills Constellation, Experience 2022-present, featured work (Basic Diet ops dashboard), Contact.
- **Steal:** draggable "Skills Constellation" (32 capabilities, drag to explore, select a skill to bring it forward) and the journey timeline. **Avoid:** some sections are long on adjectives and short on results; the featured project has no numbers.

### 2. https://www.youtube.com/channel/UCVGrYkNRMHF2lLk0TJtUp4w
- **Skipped — pure social link (YouTube channel), not a portfolio site.** Not fetched as a portfolio.

### 3. https://www.youtube.com/@TekviaTech
- **Skipped — pure social link (YouTube channel), not a portfolio site.**

### 4. https://khaledhassan.vercel.app/
- **Live.** EN only. Hero: "Khaled Hassan, Front-End Developer", with a code-object bio (`const developer = { stack: ["React.js", "Next.js"], available: true }`).
- Sections: Skills, Projects (claims 34 projects; first shown is 21 Brand full-stack e-commerce), Contact. Stack shown: React, Next.js, TypeScript.
- **Steal:** code-as-bio is a quick, readable identity block. **Avoid:** "34 projects" with only one project visible in the fetch; a big count with no list behind it reads as padding.

### 5. https://engminaashraf.vercel.app
- **Live.** EN only. Hero: "MINA ASHRAF — Building intelligent, multi-platform solutions", Clean Architecture, ASP.NET Core, Flutter, UI/UX. 840+ training hours.
- Sections: About, Skills (Backend / Front-End / Data Analyst / Mobile / UI-UX / Database / Tools), Experience, Education (with mastery % per area), Certificates, Projects (8, each with GitHub link), Services, Freelance, Testimonials (explicitly refuses to publish invented reviews: "References available on request").
- **Steal:** the honesty line on testimonials, and grouping skills by role instead of one long badge cloud. **Avoid:** very long page; mastery percentages (94%, 98%) are unverifiable and invite scepticism.

### 6. https://seif4d.com
- **Live.** EN with Arabic in the title ("مطور ومنتجات رقمية"). Hero: "I turn ideas into digital products. Strategy, design and engineering in one build process."
- Sections: Selected Work (6 projects), What I Build (Web / AI Systems / Cybersecurity / Brand & Product / Venture Building), Process (Explore / Build / Iterate / Scale), About ("More than a portfolio. A mindset."), Knowledge & FAQ, Connect. Stack: HTML/CSS/JS, React, Next.js, LLMs/RAG, Python, FastAPI, Linux, OWASP.
- **Steal:** the FAQ that answers timeline, remote work and AI honestly, including "Verified AI case studies will be published as their evidence becomes ready." **Avoid:** selected work is named but the fetched text gives almost no detail per project.

### 7. https://app.hyv.me/waitlist?ref=DF7ZBY
- **Dead / broken.** Page loads but shows an error: "Hyv took a wrong turn. The page could not be displayed." Not a portfolio.

### 8. https://eslam-portfolio-gray.vercel.app
- **Dead.** browser.open: "Page not found (page had no extractable content)". No portfolio content retrievable; do not assume it is live.

### 9. http://localhost:25786
- **Dead / not a public site.** A localhost address; not a portfolio anyone else can open.

### 10. https://gafaar22.github.io/
- **Live.** EN only. Hero: "Mostafa Gaafar, UI/UX Designer — I design clean, user-centered digital products, from enterprise ERP systems and admin dashboards to mobile apps."
- Sections: Services (UI/UX, Admin Dashboards & ERP, Mobile, Design Systems, Research), Skills & Tools (Figma, Adobe XD, Photoshop), Experience (Hanafy, Arab Apps), Contact form, "Thank you for scrolling".
- **Steal:** leading with ERP / admin-dashboard design, a niche most dev portfolios ignore, and the closing "Thank you for scrolling" line. **Avoid:** no project gallery visible in the fetch; the work is described, not shown.

### 11. https://ahmedsingap.com
- **Live.** EN with Arabic name in the title ("أحمد سنجاب"). Hero: "Fullstack Developer Portfolio — Providing the best project experience."
- Sections: Featured projects (8, each a long case write-up: Walaa Plus loyalty wallet/SaaS, Educational Center Management Platform with anti-cheat, StockScan POS, Dr. KROK medical LMS, Agency 90 multi-language site), Work experience, Achievements (1st Place Nationwide, DEPI).
- **Steal:** each project is a full story (problem, roles, features, stack, deployment) rather than a card. **Avoid:** the project texts are very long and emoji-heavy; they need editing down to a scannable case study.

### 12. https://Cancellls.com
- **Live.** EN only. Hero: "Crafting Digital Masterpieces. I build enterprise-grade, highly scalable, and beautifully designed web and mobile applications."
- Sections: About ("Engineering Beyond Limits"), Services (Frontend, Backend, Mobile), Featured Case Study (Live Market Bot: crypto algorithmic trading engine, real-time analytics, Bayesian Optimization), Contact. Stats: 5+ years, 30+ projects, 100% client success. Stack: Next.js, React, Python, FastAPI, WebSocket.
- **Steal:** one deep featured case study instead of a grid of equal cards. **Avoid:** "100% client success" and "24/7 support" are generic claims with no evidence attached.

### 13. https://eng-alhassan.com/
- **Dead.** browser.open: network error (DNS / connection refused). Domain does not resolve from here.

### 14. https://mohamedabdoprotportfolio.vercel.app/
- **Live.** EN only. Hero: "I Build Digital Experiences — Full-stack developer specializing in Flutter mobile apps, real-time web dashboards, and Firebase-backed products."
- Sections: Tech stack shown as a code snippet (a `Product` class for "Cisterna"), a dashboard mock with revenue figures, Selected Projects, About (claims 55+ products, 43+ platforms, 15+ technologies), Services (8: mobile, web, backend, API, database, real-time, dashboards, DevOps), Technologies, "A clear path from idea to launch" (Contact / Quote / Development / Delivery / Support, with an AI assistant to explain each step).
- **Steal:** the 5-step process with an explainer, and the code-snippet stack. **Avoid:** the counts (55+, 43+) look inflated against the projects actually shown; the dashboard revenue mock is decoration, not proof.

### 15. https://www.abanoubessam.com/
- **Live.** EN only (mentions Arabic/English as working languages). Hero: "Full-Stack AI Engineer. LLM features, shipped end to end." plus a live-looking API response: `GET api.abanoubessam.com/v1/me` returning JSON with role, location, focus.
- Sections: "How an AI request flows through my stack" (scanned PDF > page render > vision OCR > extract & cite > human review), AI engineering (document understanding, grounded answers, evaluation, production plumbing), Skills grouped by layer, Types of systems shipped, Experience 2019-now, Services ("in Arabic or English"), Open source (70 public repos). Stack: Python, FastAPI, Gemini, Vertex AI, NestJS, PostgreSQL, Redis, Next.js, Flutter, Docker, GCP, Terraform.
- **Steal:** the API-response hero and the pipeline diagram are the best "show, don't tell" in this batch for an AI/cloud engineer; evaluation against gold answers is a credibility line Ghassan could copy for Hermes/n8n work. **Avoid:** no individual project case studies with client outcomes; systems are described by type, not by result.

### 16. https://softsquare.vercel.app/
- **Live.** EN only. Agency site, not a personal portfolio. Hero: "Innovative Solutions for Growth — SoftSquare combines cutting-edge technology with strategic marketing."
- Sections: Services (software, marketing, web, mobile, cloud, SEO, AI agents/chatbots, video, UI/UX), Hire Dedicated Experts ("No services available at the moment"), About (founded 2015), Client Testimonials (Sarah Johnson, Michael Chen, Lisa Nguyen), Contact (Cairo, Nasr City).
- **Steal:** pairing software with marketing/AI agents as one offer. **Avoid:** stock-photo testimonials with generic Western names read as template filler; "No services available at the moment" under a Hire section is a broken promise.

### 17. https://mohamed-ragab.vercel.app/
- **Dead.** browser.open: "Page not found (page had no extractable content)". No portfolio content retrievable.

### 18. https://www.behance.net/youssefmohamed61
- **Live — Behance profile, not a standalone site.** Youssef Hamed, Graphic Designer, Cairo. "Available for Freelance & Fulltime". Stats: 487 project views, 31 appreciations, 18 followers. Experience: Senior Graphic Designer, Print Designer, Newspaper designer. About is one line plus a phone number and Instagram/LinkedIn.
- **Steal:** nothing to steal for a dev portfolio beyond the lesson that a Behance profile alone is thin. **Avoid:** posting a phone number in the About text, and an almost-empty About section.

### 19. https://Kodmora.com
- **Live.** EN, explicitly bilingual: "in English and Arabic", "Bilingual with real RTL, by default", "AR ⇄ EN", "Arabic is native, not translated".
- Sections: Products shipped (8: GitTree, WANNA, Customs Clearance, Azkar.me, Carbide, SmartCaf, Mac Cleaner, Trips CRM), Case studies (GitTree: Rust/Tauri, 3 OS, AI assistant Nour; WANNA: 2,000+ users, 100+ daily orders, 100% organic), Services (web, mobile, desktop, enterprise, AI, backend, UI/UX with "Arabic RTL designed properly"), Process (Discover 1-2 weeks / Design 2-3 / Build 6-12 / Ship / Grow), Stack, Why Kodmora, FAQ, Contact (Egypt, +20 106 745 7665).
- **Steal:** case studies in Problem > What we built > Stack > Numbers format, timelines on the process, and stating bilingual/RTL as a first-class feature. This is the strongest all-round model in the batch. **Avoid:** as a company site it is longer than a personal portfolio needs to be; Ghassan should take the structure, not the length.

### 20. https://mahmoudgebril.dev/ar/
- **Live.** Arabic-only RTL (this is the /ar/ version). Hero: "محمود جبريل · مصمم ومطور مواقع في 6 أكتوبر — متاجر أونلاين ومواقع شركات ولاندنج بيج للبيزنس في مصر والخليج. سعر واحد واضح بعملتك، و50% بس عشان أبدأ."
- Sections: What I do (stores/sites, landing pages), free offers (free CRO review, free demo), 3 steps (WhatsApp > price > build and try), Work (real screenshots of live Shopify stores: HealthyCare, MOOR), FAQ (price, payment 50/50, first month free support, Shopify in Egypt, Paymob), Contact (WhatsApp, +20 101 951 6729).
- **Steal:** the whole Arabic conversion model — real screenshots, price and deposit stated upfront, a free review/demo to start, FAQ that answers the exact objections Egyptian/Gulf clients ask. **Avoid:** it is a sales page for stores, not a developer CV; Ghassan would need the same clarity applied to cloud/automation services, not copied as a store pitch.

### 21. http://mahmoudnofaal.runasp.net/
- **Dead / blocked.** browser.open: HTTP 403, access denied. No content retrievable; do not assume it is live.

### 22. https://digitalsquid-agency.com/
- **Live.** EN only. Agency site. Hero: "we make sure your idea & Creation delivered Properly" / "We Build Digital Experiences That Turn Visitors Into Customers".
- Sections: What We Build (Company Websites, E-Commerce, LMS, Landing Pages, SEO, Hosting), Our Projects (playzone-eg, El-Volt LMS, TechNova, Interior Design), Case Studies, Contact (Facebook/TikTok/WhatsApp, +20 110 149 6540). WordPress-based.
- **Steal:** naming the project, platform and country in the project list (e.g. "El-Volt, LMS Platform, Egypt"). **Avoid:** the hero copy is vague and has a typo ("Creation delivered Properly"); the site reads as a template with the agency name swapped in.

### 23. https://eng-angluos-rezq.angluosr.workers.dev
- **Live.** EN only. Hero: "Hello, I'm [Angluos Rezq], Software Engineer — I build modern websites and powerful mobile applications. Founder of Zone A & Hexa Plus."
- Sections: Skills with percentages (Web 95%, Mobile 92%, Backend 88%, Product & UI 90%), Technology Stack, About (4+ years), Projects & Case Studies, Contact. Stack: React, Next.js, Flutter, Dart, Node.js, Firebase.
- **Steal:** founder-of-two-ventures as a credibility line. **Avoid:** skill percentages are meaningless, and the counters in the fetch read as 0 (Years Experience 0, Mobile Apps 0, Students 0) — a rendering/JS bug that makes the site look broken.

### 24. https://fat7ola.github.io/Update_portfolio/
- **Live.** EN only. Hero: "Fathy Adel, Frontend developer building responsive interfaces with React and JavaScript." CS/AI student, Beni Suef National University, expected 2027.
- Sections: About, Training & work (DEPI React track Top 5, Creativa Hub, NTI, Odoo ERP intern), Projects (Movie Discovery App, Personal Portfolio, dark-and-gold redesign — the last one honestly notes it was "built from a free HTML5 template, customised"), Training & Certificates (4, with Drive links), Skills, stats (3 projects, 4 certificates, Top 5 DEPI team).
- **Steal:** honest sourcing ("built from a free HTML5 template, customised") builds more trust than pretending. **Avoid:** only 3 projects and a certificate-heavy page; a junior portfolio that is mostly training, not shipped work.

### 25. https://portfolio-rosy-six-1xgyzzsc30.vercel.app/
- **Dead.** browser.open: "Page not found (page had no extractable content)". No portfolio content retrievable.

### 26. https://amir-elrifai.vercel.app/
- **Live, but very thin in the fetch.** EN only. Hero: "Amir Elrefai | AI Engineer". About: "I build deep learning, computer vision, and autonomous agent systems, and structure them with Clean Architecture." 19 projects across CV, LLM agents and backend; medical CV, multi-agent systems, advanced RAG, real-time detection.
- **Steal:** Clean Architecture as a stated discipline for AI work, and the medical-CV niche. **Avoid:** the fetched page is only 17 lines; a portfolio that relies on JS/interaction to show its projects fails the text fetch and probably fails a quick recruiter skim too.

### 27. https://omar-habib.vercel.app/
- **Live.** EN only. Hero: "Omar Ahmed Habib, Full Stack Developer — Coding the future with creativity and innovation."
- Sections: "Holographic Skills" / "Skill Galaxy" (each skill with stars, a rank — Legend/Master/Pro — and XP out of 1000, e.g. HTML5 950/1000, Tailwind 920/1000), "Cyber Projects" (Neon E-Commerce, AI CyberBot, Quantum Portfolio), "Initiate Contact" ("send encrypted message to the command center"), "Deploy Resume Protocol" (download resume).
- **Steal:** the gamified skill system is memorable and fun. **Avoid:** it is pure theatre — XP scores are invented, the projects are sci-fi demos, and the cyber theme would look unserious to an enterprise/ERP client. Take the playfulness, leave the gimmick.

### 28. https://ibrahim-omran.github.io/
- **Live.** EN only. Hero: "Ibrahim Omran, Flutter Developer, Cairo — 3+ years, 7+ mobile apps, Clean Architecture, MVVM, Bloc/Cubit, REST/GraphQL, Firebase, payments. Published to App Store and Google Play, freelance delivery throughout military service."
- Sections: "Things I shipped — Click a polaroid to flip it" (Road App, Koala, Mega Top, Hessaby, MHC Laboratory, QR Share, Healthify, Responsive X Toolkit on pub.dev), "Where I worked" (newest first), "My laptop stickers — My stack. Drag them around" (Flutter, Dart, Kotlin, Bloc, Riverpod, MVVM, Clean Architecture, REST, GraphQL, Firebase, Stripe, Paymob, PayPal, CI/CD, Sentry), Education, Languages (Arabic native, English intermediate), Pinned certificates, Contact.
- **Steal:** flip polaroids and draggable stickers turn a project list into something people actually play with; the "delivered throughout military service" line is a strong reliability proof. **Avoid:** almost nothing — this is one of the best-executed personal portfolios in the batch; only note it is Flutter-only, so Ghassan would need the same treatment for cloud/automation, not mobile.

### 29. https://ramez-1.base44.app
- **Live, but very thin in the fetch.** EN only. Title: "Ramez kamal portofolio". Only text retrieved: the portfolio "manages 5 data types including saas projects" and helps organise/track/share work.
- **Steal:** nothing visible to steal. **Avoid:** a Base44-generated page with a typo in the title ("portofolio") and no readable content in the fetch — a no-code builder is fine, but the result has to actually render its content.

### 30. https://Zayedart.com
- **Live.** EN only. Studio site, not a personal portfolio. Hero: "Zayed Art — Digital Studio. Building Digital Experiences."
- Sections: About, Focus Areas (Web, Mobile, Design, Growth), "Currently in development phase — We're building our first generation of products and services, launching soon", What We Do (Web, Mobile, Design & Branding, Digital Marketing), How We Work (Quality First, AI-Powered Workflows, Performance-Driven), Contact (ahmed@zayedart.com, +971 509 737 113).
- **Steal:** the "How We Work" three principles are a compact values statement. **Avoid:** "launching soon" with no work shown — a studio page with no portfolio is a contradiction; do not launch a new portfolio page before the work is on it.

### 31. https://fadyshoukry.web.app
- **Live.** EN only. Hero: "Hi, I'm Fady — Graphic designer and digital marketing creative from Cairo. I turn brand goals into sharp visuals, AI-powered photoshoots and ad campaigns that sell."
- Sections: About, Journey (Deals Resto-Bar, Dream Pajamas, freelance Pixelia on Khamsat/Fiverr/Upwork, B.Sc. CS Thebes Academy), Skills (Photoshop, Illustrator, InDesign, XD, Premiere, AI image generation/enhancement, prompt engineering, ads, analytics, photography), Projects (heading present, no project detail in the fetch), Contact (Imbaba, Giza; fadyshoukry67@gmail.com, +20 128 270 9404, WhatsApp/LinkedIn/Behance).
- **Steal:** "AI-powered photoshoots" as a named, specific service, and the journey told as roles with dates and what was actually done. **Avoid:** counters read as 0 (Years Experience 0, Industries 0) and the Projects section is empty in the fetch.

### 32. https://ahmed-saad-portfolio.vercel.app/
- **Live.** EN only. Hero: "Hey, I'm Ahmed Saad — Your store exists. I make it convert. I don't just build stores; I engineer high-converting digital experiences."
- Sections: About ("Building Stores That Actually Sell" — Shopify and EasyOrders, Facebook Ads, 6 production Shopify stores, conversion rate jump from 1.4% to 5.6%), stats (4+ years, 50+ projects, 100% happy clients), Services (Shopify dev, theme customisation, CRO & UX, performance, product setup, maintenance), Portfolio (Live Projects / Demo Projects), Workflow (Discover / Plan / Design / Develop / Optimize).
- **Steal:** the one-line conversion result (1.4% to 5.6%) is worth more than the whole services list, and naming the platforms (Shopify, EasyOrders) matches the client's world. Ghassan's equivalent is a cost/time number per system. **Avoid:** "100% happy clients" with no testimonial or name attached.

### 33. https://my-portfolio-zie8.vercel.app/#/
- **Live.** EN only. Hero: "Tarek Goda | Front-End Developer (Angular) — I build Angular applications and connect them to real data, from a QR attendance system on Google Apps Script to full CRUD apps with authentication."
- Sections: Selected work, Experience (ITI, Athar Accelerator, Quires Hub, DEPI — with concrete outcomes: QR scanner replacing manual attendance, 15 pages made responsive, 4 developers / 12 branches / 10 PRs managed), Certifications (IBM SkillsBuild badges with links), Skills (Front-End / Back-End learning / Tools & Automation), Contact.
- **Steal:** leading with one concrete, real-world system (QR attendance) instead of a generic stack list, and experience entries that state what changed. **Avoid:** the page is plain and text-heavy; the "selected work" itself is barely described in the fetch.

### 34. https://www.ali-hasan.xyz
- **Dead.** browser.open: "Page not found (page had no extractable content)". No portfolio content retrievable.

### 35. https://ahmed-phenomenal.github.io/PortFolio-Me/
- **Live.** EN only. Hero (lower on the page): "Hello there, I'm Ahmed — React Front End + PHP Back End. Full Stack Web Developer building responsive, scalable and modern web applications."
- Sections: Featured Works (17 projects: SAFQA e-auction multi-role platform, Hotel System, Cart e-commerce, Employee/retail manager, Movie App, Games Review, Yummy, Weather, Egyptian Party, Smart Login, templates, Daniels, Devfolio, Bookmark, Grid Master, Mealify), links to CV/certificates on Drive, Facebook/Instagram/LinkedIn/GitHub, email and phone.
- **Steal:** 17 projects shows range, and the SAFQA write-up (admin/seller/buyer/delivery roles, order lifecycle, payments, reporting) is a proper system description. **Avoid:** most of the 17 are tutorial-style apps (weather, movie, bookmark); quantity buries the one serious system. Ghassan should show fewer, bigger systems.

### 36. https://gdevelop.io/fr-fr/game-example/free/3d-wall-sliding
- **Live, but not a portfolio.** A GDevelop game template page: "3d wall sliding, un modèle de jeu gratuit" — a 3D first-person platformer with wall sliding, listing the engine features used (3D physics, tweening, raycast, first-person camera). French UI.
- **Note:** whoever posted this shared a game example, not their portfolio. Nothing to steal for ghassan.online except the lesson to check that a link actually is a portfolio before counting it.

### 37. https://elshemy.me/
- **Live.** Arabic-only RTL. Hero: "الشيمي لتطوير الاعمال والانظمة الادارية — أحمد الشيمي مطور أعمال وأنظمة إدارية رقمية."
- Sections: Featured programs (حسابات المقاولات بروماكس, شئون الموظفين, إدارة المزارع, حسابات المقاولات, المصروفات والإيرادات, أرشفة الصادر والوارد, عقار برو, فوترة برو ERP, دوامي برو, نبض CRM — each with a live demo and Google Sheets count), Services, Practical guides, Testimonials (10 named clients with photos and quotes), Free programs, FAQ (6 long questions: hardware, runtime vs source-code versions, how to verify, how working together works, which systems, web systems).
- **Steal:** the FAQ is the best in the batch — it answers price, payment (70% deposit), delivery, source code and trust before the visitor asks — plus live demos and named testimonials for every product. **Avoid:** the page is very long and catalogue-like; a visitor looking for the person behind it has to scroll a long way.

### 38. https://gamalkhallaf.web.app/
- **Live, but very thin in the fetch.** EN only. Title: "GM-Portfolio". Only text retrieved: "View Projects", "Download CV", "Years Experience 0", "Completed projects", and a contact form ("Send us a message").
- **Steal:** nothing visible to steal. **Avoid:** counters reading 0 and almost no readable content in the fetch — the site depends on JS/visuals that the text fetch cannot see, which is a risk for any recruiter or crawler too.

### 39. https://youssef.cutlyx.com
- **Dead / blocked.** browser.open: HTTP 403, access denied. No content retrievable.

### 40. https://ahmedhmada.com
- **Live, but very thin in the fetch.** EN only. Hero: "Ahmed Hmada Kamal | Full-Stack Developer (MERN & Next.js) — Hi, I'm Ahmed Hmada. Building B2B SaaS platforms and POS systems, one clean commit at a time."
- **Steal:** the one-liner is excellent positioning for a B2B/SaaS/POS developer — specific, not generic. **Avoid:** the fetched page is only 12 lines; if the rest is JS-rendered, a quick visitor sees almost nothing. A strong headline needs the projects underneath it.

### 41. https://karim-portfolio-ten-ecru.vercel.app/
- **Live.** EN with Arabic name in the title/hero ("كريم عبد الرءوف"). Hero: "Karim AbdEl-Raouf, Software Engineer · Flutter & Full Stack — Open to new Flutter & full-stack projects."
- Sections: Selected work ("Scroll through the products I've shipped — Quran, prayer, pet care, marketing, offers, fitness, enterprise AI and web products"), What I do ("From the first screen to the store release"), More projects (company/client apps not on the stores), Experience, Toolbox, Education, Awards, Contact ("Have an app to build?").
- **Steal:** organising work by where it lives (store products vs company/client apps) instead of by tech, and the "from the first screen to the store release" framing. **Avoid:** the fetched text names product categories but almost no individual product; the scroll interaction carries the content.

### 42. https://www.assemabudeif.com
- **Live.** EN only (positioned for Arabic-speaking businesses). Hero: "One app to run your sales, stock, and field teams — always in sync. Senior Full Stack Engineer & Mobile Developer."
- Sections: Services (Mobile, Full Stack Web, Backend & API, ERP/POS & Business Systems), Blog (AI Coding Agents in 2026, Flutter 3.47 in Production, Offline-First Flutter for ERP & POS), stats (4+ years, 8+ store apps, 30+ projects, 4 countries), Contact (Request a quote / Chat on WhatsApp). Positioning line: "offline-first ERP, POS and field-sales systems for Arabic-speaking businesses. I own delivery end to end — so the product keeps working when the internet does not."
- **Steal:** the blog as proof of thinking (three substantial, dated, opinionated articles) and the offline-first positioning, which is a real differentiator for Egyptian/Gulf field businesses. **Avoid:** no individual case study with a client or a number; the blog proves thinking, the work section does not prove delivery.

### 43. https://heshamorabi.com
- **Live.** EN only (notes "Arabic is native; English is professional"). Hero is the work itself: "Selected deliveries with supporting facts — Three Odoo Enterprise implementations and one Saudi infrastructure delivery."
- Sections: Selected deliveries (4, each numbered with scope, users, branches, modules, and a measured result — e.g. 90% reduction in stock discrepancy), Story (10+ years, Egypt and Saudi, Odoo 18/19, ZATCA Phase 1 and 2, Saudi VAT, HRSD, GOSI, payroll, WPS), Roles, Services (Odoo consulting, ERP project management, IT infrastructure/tenders), How I work (Discover / Design / Implement / Handover), Expertise (Odoo, technical delivery, Saudi localization, infrastructure), Contact (LinkedIn, WhatsApp, email; based in Riyadh, transferable Iqama).
- **Steal:** this is the best ERP proof page in the batch and the closest model for Ghassan's Servixa/ERPNext work — numbered deliveries, users, branches, modules, and one measured result per delivery. **Avoid:** the hero is below the fold in the fetch order and there is no photo/visual identity in the text; it reads like a strong CV, not a designed experience.

### 44. https://ahmedtaha.me
- **Live.** EN only. Hero: "Ahmed Taha — Applied AI engineer & Software Developer. Curious by nature. A builder at heart. I turn complex problems into software that feels simple to use. To get to know my work, take a seat at my computer."
- Sections: "Meet my computer — PERSONAL COMPUTER / 01. All my work. One desktop. Take a seat. Open an app and make yourself at home." Then: "Opening the desk… A small desk. Plenty to explore." Contact ("Let's talk").
- **Steal:** the desktop-as-portfolio concept is the most original idea in the batch — the visitor explores a computer instead of scrolling a list. **Avoid:** the fetched page is only 29 lines and the actual work is hidden behind the interaction; if the desktop does not load, there is no portfolio at all. Ghassan could use this as a "Lab / Playground" section, not as the whole site.

### 45. https://mohamina-gules.vercel.app
- **Dead.** browser.open: "Page not found (page had no extractable content)". No portfolio content retrievable.

### 46. https://5argny.com
- **Live, but not a personal portfolio.** A product/directory site: "Find your next outing in Egypt · 5argny (Khargny)". Collections by 5argny: restaurants, cafes, entertainment venues across Egypt (Luxor, Giza, Marsa Matrouh, Alexandria, Sheikh Zayed), with open status, most-viewed rankings and counts.
- **Note:** this is someone's shipped product, shown as proof of work. The portfolio lesson is to show a live product with real listings and rankings, not a screenshot. **Avoid:** counting a product homepage as a portfolio — it says nothing about the person who built it.

### 47. https://portfolio-adham-2xke.vercel.app
- **Live, but very thin in the fetch.** EN only. Title: "Adham Ramadan — Software, Flutter & UI/UX". Only section headings retrieved: About me, Education, Skills, Experience, Services, "Back to top".
- **Steal:** nothing visible to steal. **Avoid:** headings with no content in the fetch — either the content is JS-rendered or the page is mostly empty; either way a visitor sees a skeleton.

### 48. https://farajai.com
- **Live, but very thin/minimal in the fetch.** EN only. Title: "Abdulrahman Faraj — Full-stack & AI Engineer | Faraj". Structure: 01 About, 02 Pillars (Build / Create / Grow), 03 Capabilities, 04 Selected Work, 05 Process, 06 Contact ("LET'S BUILD, SOMETHING." hello@farajai.com, GitHub).
- **Steal:** the minimal numbered structure (About / Pillars / Capabilities / Selected Work / Process / Contact) is a clean skeleton Ghassan could reuse, and "Build / Create / Grow" is a tighter positioning than a stack list. **Avoid:** the fetch shows the skeleton and almost no content — minimalism only works if the selected work underneath it is strong.

### 49. https://mohamed3sman.github.io/portfolio-website
- **Dead.** browser.open: "Page not found (page had no extractable content)". No portfolio content retrievable.

### 50. https://omar-khaled.vercel.app/
- **Live.** EN with Arabic in the title ("عمر خالد مطور ثيمات سلة"). Hero: "Omar Khaled is Front-End Developer — Crafting Modern Interfaces. Egyptian. Mansoura Based."
- Sections: Who I am, stats (1+ years, 5+ projects, 100% client satisfaction), Location / Work Status / Education / Email card, Work Experience (Salla Theme Developer at TAR Group; Coding Instructor at iSchool, 500+ students; Mentor at ITI, 200+ students in NVIDIA Generative AI), Skills, GitHub contributions (682 in the last year, though the fetch also shows a "Sample data — GitHub unreachable" note), Contact (freelance, email, +20 102 145 9497, GitHub/LinkedIn/WhatsApp).
- **Steal:** the GitHub contributions block and teaching numbers (500+ / 200+ students) as social proof — Ghassan has the same asset in AWS SBG / Edux teaching. **Avoid:** the GitHub block shows contradictory data ("Sample data — GitHub unreachable" next to 682 contributions); a broken live-data widget is worse than no widget.

### 51. https://wa.me/+201202565216
- **Skipped — pure contact link (WhatsApp), not a portfolio site.**

### 52. https://farghaly.dev
- **Live.** EN only. Hero: "Hi, I'm ABO FARGHALY! I'm a 22-year-old web developer with a passion for building web applications. JavaScript, TypeScript, React, Next.js…"
- Sections: Experience (CS student HICMIS 2021-2025; Personal Projects; Open Source Contributor, Devxor Team founder; Freelance Developer; Web Developer at Clear Source Translation). Work described: task manager, portfolio site, Discord moderation bots, custom APIs and backend for small businesses.
- **Steal:** founding/leading an open-source team (Devxor) as a leadership proof, not just a skill. **Avoid:** the page is a short CV with no project links, screenshots or live demos in the fetch; "passion" copy and an age in the hero date the site fast.

### 53. https://tomdev-understory.pages.dev/site/
- **Live.** Arabic-only RTL. Hero: "TOM.DEV — ببني مواقع بتشتغل وإنت نايم" (I build websites that work while you sleep).
- Sections: Nav (الرئيسية / أعمالي / يعني / تواصل), Work (4 projects: Loadout, زعفران, قطن, وسم — website / online store, HTML/CSS/JS, each linking out), Contact ("احكيلي عن مشروعك", tameermohamed303@gmail.com, Instagram/Facebook/WhatsApp).
- **Steal:** the Arabic headline is a strong, memorable promise, and the work is shown as named client projects, not tech demos. **Avoid:** only 4 projects, all HTML/CSS/JS, with no case detail, pricing or process — the headline promises more than the page delivers.

### 54. https://mohamed-emad-astro.vercel.app
- **Live.** Bilingual on the same page (EN headings with Arabic subheadings). Hero/title: "Mohamed Emad Ali | Portfolio". Sections retrieved: Credentials / Certificates & Achievements ("Verified certifications in development, cloud, and security"), Services ("Need Help with Your Project? تحتاج مساعدة في مشروعك أو هندسة النظام؟" — Web Development / تطوير المواقع, DevOps & Infrastructure / البنية التحتية والعمليات, Network & Security / الشبكات والأمان, each with an EN line and an Arabic line).
- **Steal:** the dual-language service block — EN line, Arabic line directly underneath — is the simplest bilingual pattern in the batch and the easiest for Ghassan to copy. **Avoid:** the fetched page is only 43 lines and shows no projects at all; bilingual headings with no work underneath do not sell anything.

### 55. https://portfolio.shalabyziad94.workers.dev/
- **Live, but very thin.** EN only. Hero: "Ziad Shalaby — Full-stack developer specialized in Django and Angular. Interested in web development, open-source software, and building clean, practical tools that solve real-world problems."
- Sections: a personal-details table (name, Egypt, phone, email, LinkedIn, GitHub, Faculty of Computers and Information Damanhour University, open to remote & freelance), plus short lines on clean code and the gym.
- **Steal:** the details table is a fast, scannable "hire me" card. **Avoid:** a table is not a portfolio — no projects, no stack detail, no proof; this is a CV in a web page, not a case for hiring.

---

## Method note

- Every URL was fetched verbatim with browser.open. Failures are recorded as the tool reported them (no extractable content / DNS / HTTP 403 / 429 rate limit). Nothing was guessed, signed into, liked, commented on, or bought.
- Two 429 rate-limit episodes occurred (after the first 8 parallel fetches, and again later). After each, I waited 90 seconds and continued one URL at a time; the 429s cleared and the remaining URLs fetched normally. The three URLs that hit 429 in the second episode (softsquare, ahmedhmada, karim-portfolio) were all re-fetched successfully afterwards and are recorded as live above.
- Text fetches cannot see JS-rendered content. Sites marked "thin in the fetch" may look richer in a real browser; that itself is a finding — if the content does not survive a text fetch, a recruiter skim and a search crawler see the same thin page.
