# Batch 2 findings — portfolio-376

Checked 2026-12-02, one browser.open fetch per URL, read-only. No likes, comments, sign-ins or purchases.

## Summary

- Total URLs in batch2.txt: 55
- Live portfolio sites: 43
- Dead / no extractable content: 7
- Skipped as pure social: 3 (tiktok.com, facebook.com/61597304901709, linkedin.com/in/eng-abdelhakeem-abdallah)
- Separate Drive links, not portfolio sites: 2 (a Drive folder of data projects, and a Drive PDF)
- Arabic / bilingual: 7 with meaningful Arabic. 5 Arabic-first / AR-only (byrabea, karim-gamal, mesori, portfolio.mada69, ahmed01141277698 splash), 1 clearly bilingual AR/EN (mohammed-ramadann, 2 languages), 1 with Arabic case studies on an English site (Elhabib). The other 36 live sites are English only, even when the owner lists Arabic as a language.
- Ghassan's own site is in this batch: ghassan.online, live, counted in the 43.

Dead / no extractable content (7): hans-cafe.runasp.net (403), omar-shaer.tech, hamza-soliman-portfolio.vercel.app (404), mohamed-reda-eg.vercel.app, talharayan.com, mohamed-elsahzely.vercel.app, eslamelfarportfolio.vercel.app. All returned no extractable page text in the fetch; do not treat as proven offline, only as unverifiable from this fetch.

## Top 5 creative patterns in this batch

1. Outcome and proof first, not a skill list. Elhabib leads with a free audit, priced tiers and case studies that state what changed. Sahylak (portfolio.mada69.tech) shows real November 2026 numbers for a live barber bot: 7 confirmed bookings, 250 AED, 4.9/5, plus a before/after WhatsApp chat. AhmedInnov shows 47+ apps, 99.95% crash-free, checkout cut from minutes to under 30 seconds, and 73K+ AI chats. Ghassan should do the same for Servixa ERP, WhatsApp bots and n8n: one live number per project.
2. Arabic-first, RTL product storytelling. Karim Gamal is Arabic-first with a project cost calculator, offline cashier/POS systems, and a 19-language B2B platform as proof. Byrabea is Arabic RTL with a 3D interactive career stage. Sahylak is Arabic RTL with sector tabs (clinic, salon, cafe, restaurant, gym, lessons, spa) and a live try-it-on-Instagram step. This is the gap in Ghassan's English-only site: Arabic clients need to see the bot / system in Arabic, not just be told it supports Arabic.
3. A themed narrative identity, carried through every label. ElnegmSec is a classified dossier: Case Files, Notes from the Desk, black-bar redactions, method over trophy shelf. Abdallah Elsayed is a pirate Captain's Log: Treasures, Arsenal, Messages from the Sea, Parley. Alsahy is "The Story": Passion First, Code Second, a competitive-programming journey in chapters. Salah Yasser is a terminal: whoami, skills --list, ls ./projects, certs --verify. A theme makes a site memorable; a generic "About / Skills / Projects" list does not.
4. Case studies with structure, not just screenshots. Osama Rafat uses Situation / Task / Action / Result per ML project, with metrics (R2 0.9748) and a pipeline list. Ahmed Saber lists 10 projects with scope and status, and shows only certificates with readable, verified contents. Mohamed Emad shows each product as layers (app, web, API, DB) with the parts he built highlighted. Mostafa Amin splits the site into two career directions, ERP/POS engineering and QA automation, each with its own case study. Ghassan's ERPNext / WhatsApp / n8n work fits this exactly.
5. Interactive or 3D proof, not decoration. AhmedCoder is a 3D portfolio (Three.js, WebGL, GSAP) with an Arabic RTL clinic project among the featured work. Al-Moatasem Awwad has a Windows XP you can actually use in the browser as a portfolio, a live 3D Earth-data observatory, and a bilingual Arabic/English voice companion. Maged Abdulaziz is motion-led: design, code, motion as one feeling, with a showreel. Protofolio-Beqy opens with draggable pure-CSS 3D shapes. Nour Eldein has an intro splash and a project enquiry form with budget ranges. Use one interactive proof, not five animations.

## Best 5 sites in this batch

1. https://portfolio.mada69.tech — Sahylak, Ahmed Hamdy. Arabic RTL WhatsApp/Instagram/Messenger booking bots. Real numbers, before/after chat, sector tabs, live trial, FAQ. Closest model for Ghassan's WhatsApp AI agent service.
2. https://Elhabib.dev — Elhabib Elhab, Marrakech. Best conversion structure in the batch: outcome headline, case studies, three priced tiers (Launch 5,000 MAD / Growth 7,000 / Authority from 8,000), free audit, FAQ, "if you do not need a new site, I will tell you".
3. https://ahmedinnov.com — Ahmed Mohamed, CTO Ahmed Innovation. Founder-led studio, 47+ apps, 6+ years, metrics everywhere, WhatsApp project picker that drafts the message, 2019-2025 timeline, Egyptian payment gateways (Paymob, Fawry, Kashier, Vodafone Cash), Arabic AI sales bot with 73K+ conversations.
4. https://karim-gamal.vercel.app — Karim Gamal. Best Arabic-first portfolio in the batch: RTL, services, offline desktop/POS systems, project cost calculator with instant PDF quote, price range 3,000-15,000 EGP shown openly, client reviews, FAQ, 100% PageSpeed claim per project.
5. https://almotasembellahawwad.vercel.app — Al-Moatasem Awwad. Most creative: live Cairo clock, 5-step product method, 6 selected works with Live / In development / Open source status, Windows XP in the browser, 3D Earth observatory, bilingual AR/EN voice companion, AR/EN mind-map tool.

Honourable mentions: https://portfolio-a-saber.vercel.app (verified certificates, 10 projects across AI/RAG/embedded), https://mohamedemad.dev (layered product breakdowns), https://portfolio.ashh.me (scroll-through architecture layers, 300k+ user product), https://ahmedcoder.vercel.app (3D, Arabic RTL clinic), https://joo-portflio.vercel.app (closest stack to Ghassan: Node, PostgreSQL, Odoo, n8n, LLMs).

## Per-URL findings

### 1. https://hans-cafe.runasp.net
- Dead in this fetch: HTTP 403, access denied, no content extracted.
- Appears to be a cafe project, not a personal portfolio. No stealable idea, no flaw to judge beyond being unreachable.

### 2. https://www.tiktok.com
- Skipped: pure social link, not a portfolio site. No content assessed.

### 3. https://facebook.com/61597304901709
- Skipped: pure social link (Facebook profile), not a portfolio site. No content assessed.

### 4. https://mohammed-ramadann.github.io/
- Live. Mohamed Ramadan, graphic designer, Egypt. Hero: "Hi, I'm graphic designer", open for freelance, 11 projects, 2 languages AR/EN, Adobe Certified Professional 2026.
- Sections: Work, About, Experience, Education, Skills, Services, Contact. Process shown as Brief / Concepts / Revisions / Final files.
- Language: bilingual AR/EN layouts (work mixes Arabic and English). Standout: bilingual design work as the selling point, with real client sectors (pharma, consumer brands) and print-on-demand / colouring books as a second income line. Flaw: junior positioning is honest but the site leans on services, not on one flagship result.

### 5. https://devmartha1.github.io/personal-portfolio/
- Live. Martha, frontend developer, EN only. About, Services, Recommendations, Resume, Skills, Projects (Bite & Delight, Dream House, Brew Cafe, Smart Health Dashboard, Wiki Commerce), Certificates, Contact.
- Standout: certificates with verifiable links (CS50x, NTI/ITIDA 98%, ALX) and real project descriptions with a stack per project. Flaw: a testimonial still contains lorem ipsum placeholder text, and the page exposes birthday and phone number; a template feel despite good content.

### 6. https://omar-shaer.tech
- Dead in this fetch: no extractable content. No headline, sections or language could be verified. Do not cite as a portfolio.

### 7. https://nour-dev1.vercel.app/
- Live. Nour Eldein Ahmed, growth engineer / Flutter / automation / graphic designer. EN only. Hero: "Hi, I'm Nour Eldein I am a growth engineer. flutter developer. automation developer. graphic designer. product builder."
- Sections: Selected work, Trusted by, Where I've worked, Skills with % bars (Flutter 95%, Firebase 90%), Trust & numbers, Certificates, Volunteering, plus a project enquiry form with budget options (<$1,000 to $10,000+).
- Standout: the enquiry form qualifies budget and project type before contact, and "Things I built that I'd still ship today" is a stronger framing than "my projects". Flaw: selected work and trusted-by sections had no project/company names in the extracted text, so the proof feels thin.

### 8. https://hamza-soliman-portfolio.vercel.app/#home
- Dead: HTTP 404. No content extracted.

### 9. https://Elhabib.dev
- Live. Elhabib Elhab, web developer, Marrakech. EN site, with case studies in Arabic, French and English (one Arabic RTL). Hero: "A website that turns visitors into booking requests on your WhatsApp."
- Sections: case studies, products he runs himself, Pricing (Launch 5,000 MAD, Growth 7,000 MAD, Authority from 8,000 MAD), free audit, FAQ, about. Each tier has a full expandable breakdown.
- Standout: best conversion copy in the batch; every section answers a hesitation, prices are public, and the free audit is a low-friction first step. Flaw: long pricing pages risk burying the actual work; the case studies need the click to see the sites.

### 10. https://drive.google.com/drive/folders/1vZ_nJpd6YamGv-aZwDib8WKTWYlYI6fV
- Separate: Google Drive folder, not a portfolio site. Title "My projects". Contains 3 folders: ETL from handwriting to Excel by sql, Excel projects, Power bi projects.
- Standout: a Drive folder is a fast way to share data work, but it is not a portfolio; no headline, no story, no contact. Flaw: relies on Drive's browser warning and folder browsing.

### 11. https://mohamed-reda-eg.vercel.app
- Dead in this fetch: no extractable content. No headline, sections or language could be verified.

### 12. https://www.byrabea.com
- Live. Ahmed Rabea, HSE (health and safety) officer, Egypt. Arabic RTL, with English labels. Hero: HSE officer who turns safety standards into a daily decision that protects people on site.
- Sections: experience across hotels / construction / factories, field work, career journey, founding experience (Nano Tech Security Systems), skills and training, certificates, about, FAQ, CV download.
- Standout: a 3D interactive career stage ("move the mouse or tap any station") and quantified proof (6+ years, 4 sectors, 5 certified programmes). Flaw: a non-tech field, so the lesson is the format, not the content; the English is limited to labels.

### 13. https://portfolio-a-saber.vercel.app/
- Live. Ahmed Saber Hussein, AI & software developer, Damietta. EN only. Hero: "drawn to intelligent applications, thoughtful software, useful data stories, and the quiet precision of embedded systems."
- Sections: Selected Work (10 projects: Clinical RAG, Smart Contract RAG, Fire Fighting Robot, Bomb Disposal Robot, Smart Home, Movie App, Learning Platform), Services (7: AI/RAG, React, Backend, UI/UX, Mobile, Data, Embedded), About, Education, Skills, Certificates, Community & Competitions.
- Standout: certificates section says "Only certificates with readable, verified contents are shown" and shows each certificate image; projects span AI, web, data and hardware, which proves range. Flaw: very long single page; the breadth (10 projects, 9 skill groups) dilutes the AI/RAG specialism.

### 14. https://talharayan.com
- Dead in this fetch: no extractable content. No headline, sections or language could be verified.

### 15. https://mohamed-elsahzely.vercel.app
- Dead in this fetch: no extractable content. No headline, sections or language could be verified.

### 16. https://mohamed-yassien.github.io/
- Live but thin. Mohamed Yassien, Flutter developer. EN only. Only extractable text: "Flutter developer building fast, polished iOS & Android apps" and "See the apps I built".
- Standout: extreme brevity is a choice; one line plus one call to action. Flaw: no projects, skills, about or contact in the extracted text, so there is nothing to judge or hire on.

### 17. https://eslamelfarportfolio.vercel.app
- Dead in this fetch: no extractable content. No headline, sections or language could be verified.

### 18. https://mohamedemad.dev
- Live. Mohamed Emad, software engineer, Minya. EN only. Hero: "Software Engineer. I build products end to end." Co-founder, DigiWay.
- Sections: 4 main products (TaxiMatch taxi dispatch, Web Creator multi-tenant SaaS, Ajlcom automotive marketplace, NAA education system), Also built, Languages, Backend, Frontend & Mobile, Databases, Integrations, DevOps, Experience, Education.
- Standout: each product is shown as layers (mobile / web / API / DB) with "Highlighted layers are the parts I built", and each has real integrations (PostGIS, Socket.IO, GoCardless, Mapbox). Flaw: no prices, no client results, and no contact section in the extracted text beyond a phone number.

### 19. https://abdo-amr10-portfolio.vercel.app
- Live. Abd El-Rahman Amr, junior back-end .NET developer, Menofia. EN only. Hero: "Junior Back-End .NET Developer… Building RESTful APIs, MVC applications, and AI-driven SQL workflows with ASP.NET Core, EF Core, and SQL Server."
- Sections: About, Technical Skills (grouped: .NET, Database, Security & Auth, Architecture, Frontend, Dev Tools), Education, Experience, Featured Projects (Enterprise AI Copilot, MyUni Hub, E-Commerce API, each numbered with outcomes and GitHub/live demo links).
- Standout: the Enterprise AI Copilot project is explained as a system (LLM to SQL, SELECT-only validation, branch-level filtering, self-correction loop), not as a bullet list. Flaw: the stat counters render as 0 in the extracted text (Enterprise Internship 0, Training Programs 0, Technologies 0), which undermines the professional feel.

### 20. https://protofolio-beqy.vercel.app/
- Live. Mudhther Yaseen, developer (Khartoum / Cairo). EN only. Hero is interactive: "3D Geometric Shapes — Every shape is pure CSS 3D… Drag any shape to rotate it."
- Sections: About, Education, Technical Skills (icons per tool), Interests, Projects (Dental Clinic, Hobbie, HiTeckKart, Dental Clinic Web App, Employee/Student systems), Backend Projects (Banking API, Quiz, Library, Chat, E-Commerce, Blog API, each with Tech Stack and Key Features), Certifications, Contact.
- Standout: the draggable CSS 3D hero is a memorable, code-first proof of skill, and each backend project gets its own stack and features. Flaw: very long, with repeated similar CRUD projects; birthday and phone are published on the page.

### 21. https://mosa46970-lgtm.github.io/portofolio/
- Live. Khaled Refaat, front-end developer. EN only. Hero: "WELCOME TO THE FUTURE — Hi, I'm Khaled Refaat. I build fast, modern, and interactive web experiences."
- Sections: About, stats (4 projects, 1+ year, 5 technologies, 100% self-taught), Technical Skills, Learning timeline (2025 HTML/CSS, JS/DOM, now React), Selected Projects (Sharik Platform, Portfolio Website, HTML & CSS course, Ta3limy Arabic coding platform in progress), Services, Contact.
- Standout: a learning timeline that shows progression honestly, and an Arabic coding education platform as a project. Flaw: every skill is listed as 100%, which reads as padding, and only 4 projects are shown.

### 22. https://portfolio.moayied.online/
- Live. Moayied, software developer, CS student. EN only. Hero: "Building digital products — I build software across platforms."
- Sections: About (Practical Development, Multiple Platforms, Core Technologies), Skills & Technologies (Languages, Android & Flutter, Web, Desktop, APIs & Data, Core Concepts), Featured Projects, Downloadable Products.
- Standout: "Downloadable Products" as a section, and a marquee "BUILD CREATE CODE SHIP". Flaw: Featured Projects and Downloads both rendered as "Loading projects..." / "Loading downloads..." in the fetch, so the core proof was not visible.

### 23. https://eng-angluos-rezq.angluosr.workers.dev/
- Live. Angluos Rezq, software engineer, Minya. EN only. Hero: "I build modern websites and powerful mobile applications. Founder of Zone A & Hexa Plus."
- Sections: Skills with % (React/Next 95%, Flutter 92%, Node/Firebase 88%, Product/UI 90%), Toolkit, About, Projects & Case Studies, Contact.
- Standout: founder of two ventures (a course academy and a digital marketing company) is the differentiator, not the stack. Flaw: the stat counters render as 0 in the extracted text, and no individual project is named in the extracted text.

### 24. https://karim-gamal.vercel.app
- Live. Karim Gamal, full-stack developer, Minya. Arabic-first RTL, with English in the title and tech terms. Hero is in Arabic; services, about, projects, offline systems, work process, academy, reviews, FAQ, contact.
- Sections: technologies, services (websites, stores, content, SEO, Arabic logos), About, Projects (personal site with AR/EN + dark mode, handmade store, PHP store, 19-language B2B export platform, electrical works site, furniture transport site), Offline/Desktop systems (booking, blood bank, restaurant cashier), Work steps, Articles, Reviews, FAQ.
- Standout: a project cost calculator with an instant PDF quote, public price range 3,000-15,000 EGP, and proof per project (100% PageSpeed, SEO schema, 19 languages with RTL/LTR). Flaw: contact details (phone, email, date of birth, age) are published in the about section; the page is very long.

### 25. https://my-portfolio.ahmedgamalsaleh80.workers.dev
- Live. Ahmed Gamal, data engineer. EN only. Hero: "Transforming raw data into actionable intelligence." Available for opportunities, Arabic native, English professional.
- Sections: About, Skills with % (Python 85%, SQL 88%, Azure 78%), Work Experience (instructor at DEMI/iSchool, freelance), Featured Projects (CKD drug risk 96%+ accuracy, E-Commerce System Design, Market Forecasting, Real-Time Traffic Pipeline on Azure), Education, Courses & Certifications, Contact.
- Standout: each project states a metric or a method (96%+ accuracy, RMSE/MAE/MAPE, real-time Azure pipeline), and teaching is presented as work experience. Flaw: the hero stat counters render as 0 in the extracted text.

### 26. https://mahmoudabdelhakam.dev/
- Live. Mahmoud Abdelhakam, junior full-stack developer, Egypt. EN only. Hero: "Where thought becomes interface — Built with care. Made to mean more."
- Sections: Selected work (Shaghallny junior jobs/portfolio platform, NODAL Store e-commerce), More work (Hekaya Arabic kids stories with 60 stories and audio, Cartawy Arabic one-page store builder for small sellers, CollabSpace, Wudu & Salah Arabic-first learning), About, Education & experience, Courses, Tools.
- Standout: Arabic-first products are the differentiator (Hekaya, Cartawy, Wudu & Salah), and Shaghallny is a portfolio builder for juniors, a product not just a project. Flaw: "junior" framing throughout; the two featured projects are shown before the stronger Arabic products.

### 27. https://ghassan.online/
- Live. Ghassan Elgendy, the requester. Reference only, not a competitor. Clean terminal-style site, EN only, text-heavy. Sections: About, Stack, Projects, Experience, Blog, Toolbox. Hero: "Cloud, automation & IT engineer. I build on AWS, run a homelab, and write down what breaks."
- Standout vs this batch: the terminal / log framing is distinctive and honest. Gap vs this batch: no Arabic, no project numbers or outcomes, no prices or enquiry form, projects are listed rather than shown as case studies.

### 28. https://almotasembellahawwad.vercel.app
- Live. Al-Moatasem Awwad, creative technologist & product engineer, Badr City. EN only. Hero: "Independent product engineer and AI engineering student… I build software products, AI systems and unusual digital experiences." Live Cairo clock on the page.
- Sections: About, 5-step method (Start with the product problem / Design the system / Build for real use / Refine / Ship, then learn), Selected work 6 (3D Earth observatory, AI interface engine, AR/EN mind-map tool, bilingual AR/EN voice companion, Windows XP in the browser, news/market dashboard with AI sentiment), Toolkit.
- Standout: most creative in the batch; the XP-in-browser portfolio and the bilingual Arabic/English voice companion are products, not demos, and each project has Live / In development / Open source status. Flaw: no prices, no contact form in the extracted text, and the work is so varied that a hiring manager has to work to find the relevant skill.

### 29. https://www.magedabdulaziz.com
- Live. Maged Abdulaziz, creative frontend developer, Cairo. EN only. Hero: "I build production-ready interfaces that feel alive." Frontend: React, Next.js & Motion.
- Sections: four principles (Design aware, Code led, Motion minded, Ready to ship), Work with me, Featured Projects, Web Services, Approach, client logos (Reflections, SDM, El Masref, Deraya, Dermalake, Hands of Hope, Athear, Maharat, Etcha), showreel.
- Standout: motion is presented as a discipline with a reason ("Movement with a reason to exist", "Motion is used to clarify state"), not as decoration, and client logos give instant credibility. Flaw: featured projects are named only as 01-04 in the extracted text, so the work itself is hard to judge from text alone.

### 30. https://ahmed01141277698.github.io/My-Portfolio/
- Live but thin. Ahmed Badawy, web developer. Arabic splash only in the extract: "جاري التحضير... إعداد تجربة مميزة لك" (preparing, setting up a special experience for you), with a {Return} button.
- Standout: an Arabic loading / teaser screen is at least a language choice. Flaw: no portfolio content was extractable beyond the splash; it reads as unfinished.

### 31. https://mesori.app
- Live, but a product site, not a personal portfolio. Mesori, an educational quiz game about Ancient Egypt. Arabic only, RTL.
- Sections: iPhone install instructions, What is Mesori, Features (levels, 1v1 challenges, points/badges, leaderboard, safe messages), levels, Google sign-in and privacy, safety and age 13+.
- Standout: excellent Arabic product copy and a clear install path for a web version when the App Store version is unpublished; the developer's portrait is the only portfolio hint. Flaw: as a portfolio it fails; there is no about-the-developer, stack, or contact section on this page.

### 32. https://www.linkedin.com/in/eng-abdelhakeem-abdallah?utm_source=share_via&utm_content=profile&utm_medium=member_ios
- Skipped: pure social link (LinkedIn profile), not a portfolio site. No content assessed.

### 33. https://ahmedmomen.site
- Live. Ahmed Momen, software engineer & creative director, Egypt. EN site with Arabic testimonials. Hero: "Helping brands shine — My goal is to CATCH EYES."
- Sections: Show Case, courses via Binexel, Tweeno learning app (coming soon), Content Creator on Facebook, Reviews (20 selected Facebook comments, mostly Arabic).
- Standout: social proof is the whole site: 20 real Facebook comments in Arabic praising the teaching, plus a video, plus courses. Flaw: no project list, stack or CV in the extracted text; it sells the creator, not the engineering.

### 34. https://joo-portflio.vercel.app/
- Live. Yousef Elaraby, backend & full-stack developer. EN only. Hero: "Backend & Full-Stack Developer — I build websites that help businesses scale." Stack includes Node, Express, PostgreSQL, Odoo, Python, React, n8n, LLMs.
- Sections: About (Scalable Systems, Data Engineering, Web Apps & AI), Technical toolbox, Featured projects (El Zukhrof real estate & property management, Al Abed Digital Lock smart access, PICS Egypt industrial catalog with custom 3D), Certifications, Contact.
- Standout: closest stack to Ghassan in the batch (Node, PostgreSQL, Odoo, n8n automation, LLM integration), and each project lists the engineering decisions (RBAC, JWT, Open Graph, Multer, SEO schema, 3D CSS). Flaw: no prices, no metrics, and the URL itself has a typo ("portflio").

### 35. https://alsahy.github.io
- Live. Abd-Alrahman Alsahy, data scientist & storyteller. EN only. Hero: "Data Scientist & Storyteller. I build systems that bridge algorithms and life."
- Sections: About ("Passion First. Code Second."), Famous Projects (Qaddemly AI Platform, Sleep & Lifestyle research, TSP Genetic Algorithm, Android Market EDA), Competitive Journey (ECPC spark / comeback finalist rank 146 / coach, 7 teams coached in ECPC 2026, 3 reached finals), 1st Place Innovation (RESWP green energy), Internships, Volunteering & Leadership.
- Standout: the competitive journey is told as a story with ranks and dates, and "Ready for full-time innovation: Dec 1, 2026" is a clear availability date. Flaw: projects link out to GitHub rather than being shown as case studies on the site.

### 36. https://eg-dev1.itch.io/
- Live. EG Dev, game developer, itch.io profile. Mixed Arabic and English game titles. Games include Lakes of blood, الألوان المفقودة (The Lost Colours), find the ship, Spike in, رجل في ارض المغامرات, لعبة عشوائية جدا, back to home, goreldeen game, maze game, Choose A Path, online, جلال في عالم الألعاب, sad blue and binck squares, war of spaace, blue and red, where is My fish.
- Standout: playable in the browser, which is the strongest possible proof for games; Arabic game titles show a local audience. Flaw: it is a storefront list, not a portfolio; no about, stack, or contact.

### 37. https://protoflieo-app.vercel.app/
- Live. Zyad Ahmed, mobile & frontend developer. EN only. Hero: "I build cross-platform mobile apps and modern web interfaces with React Native, Expo, and Next.js."
- Sections: About, Skills (Mobile, Frontend, Backend/Supabase, Python/C#/Unity), Projects (Al-Huda Academy App, Naw3ya exam platform, Stellar Voyagers, Snake Game, Fireworks Animation), Services, Contact. Stats: 11+ projects, 10+ tools, 4+ years, 100+ GitHub commits.
- Standout: each project states the delivery state (Android APK ready, Play release pending client approval), which is honest and client-relevant. Flaw: the stats are generic and the projects are mostly student / small-client work with no metrics.

### 38. https://kareem-mohsen-dev.github.io/kareem-portfolio/
- Live. Kareem Mohsen, front-end developer, CS & AI graduate 2026. EN only. Hero: "Thoughtful design. Clean code. Better experiences."
- Sections: About, Tech Stack (HTML, CSS, JavaScript, Git & GitHub, each with a role label), Selected Work (Kemo Store fashion e-commerce, one project), Approach (Understand / Build / Improve), Contact.
- Standout: a clean, honest junior site: one featured project done well, a simple 3-step process, and a "More in progress" note instead of padding. Flaw: only one project and four tools; it proves potential, not range.

### 39. https://ahmedcoder.vercel.app
- Live. Full-stack developer, 3D portfolio. EN only. Hero is a 3D experience (Loading... in the extract), with What I Do sections.
- Sections: Skills with % (Frontend 95%, Backend 90%, UI/UX 85%, 3D & Animation 80%), stats (5+ years, 50+ projects, 30+ clients, 100K+ lines), Featured Projects (OmniFlow student OS, Clinic Management System in Arabic RTL, SaaS landing, Egyptian Museum Experience 95+ Lighthouse with zero frameworks, Tech Company Portfolio, Chef's Corner e-commerce, Furniture Store, Analytics Dashboard, LMS Platform, Developer Portfolio).
- Standout: the Arabic RTL clinic management platform is a direct model for Ghassan's bilingual work, and the Egyptian Museum project proves performance without frameworks. Flaw: the hero is a loading screen in text extraction, and the stats (50+ projects, 30+ clients) are not backed by named clients in the extract.

### 40. https://mostafa-amin-portfolio.vercel.app/
- Live. Mostafa Amin, software engineer, 6+ years. EN only. Hero: "Software Engineer with 6+ years of experience in enterprise ERP/POS systems, backend and database development, frontend development, and QA automation."
- Sections: Specializations (two career directions: software engineering and QA automation), Featured Projects (AlAmeenPOS enterprise ERP/POS platform, C#/.NET, ASP.NET Core, PostgreSQL, EF Core, React 19, TypeScript, MediatR, Redux, SignalR), Contact.
- Standout: the dual-track framing is the idea to steal: one portfolio, two hireable directions, each with its own case study, instead of one mixed list. Flaw: only the first project was visible in the extract; the rest sits behind a Projects page.

### 41. https://salahyasse346-collab.github.io/My_Portfolio/
- Live. Salah Yasser Ali, penetration tester, Cairo. EN only, terminal style. Hero: whoami — "I'm a penetration tester and cybersecurity specialist… OWASP Top 10, offensive security tooling and Python automation."
- Sections: skills --list (Web, Pentest tools, Network, AD & Defense, Scripting, OS, Platforms), certs --verify (eJPTv2, CCNA, NSE4, CCEP, Linux+, MCSA), Training & Education, ls ./projects (Stored XSS real-world bug, AD Lab + FortiGate, Encrypted Password Manager, Enterprise Network Design, CTF & Bug Bounty), Contact.
- Standout: the terminal framing fits the field perfectly, and the Stored XSS write-up states discovery, proof and remediation, not just a tool list. Flaw: very close in style to ghassan.online's terminal theme, so it is a warning as much as a model: the same theme needs different content to stand out.

### 42. https://cool-credit-442d.bm767980.workers.dev/
- Live. Abdallah Mahmoud, mechatronics, 20. EN only, with Arabic noted. Hero: "From a sensor reading to a motor turning, I build the whole path… I'd rather show you exactly where physics stops being theory than sell you a title."
- Sections: Profile, How it works (Sense / Decide / Act / Report, one loop for every machine), Stack (Code, Boards & bench, Tools, Spoken Arabic/English), Resume (one-page PDF), Contact (WhatsApp, Telegram, TikTok, Facebook).
- Standout: the Sense-Decide-Act-Report loop is a perfect one-idea explanation of the whole field, and the honest "early in this, I'd rather say so" voice is memorable. Flaw: the stat counters render as 0 in the extracted text, and there is no project list in the extract beyond the stack.

### 43. https://osama-rafat-portfolio.vercel.app/
- Live. Osama Rafat, AI & ML engineer, El Shorouk Academy. EN only. Hero is the About section; the page is numbered 02-08.
- Sections: About, Education, Skills, Experience, Services (each with Deliverables: trained model, evaluation report, reusable code), Projects (Garbage Classifier, InDrive Fare Prediction R2 0.9748, Student Specialization Classifier), Contact.
- Standout: every project uses Situation / Task / Action / Result, with metrics, plots and a GitHub link, and every service lists its deliverables. Flaw: the hero is missing in the extract (the page starts at section 02), and the design is a standard numbered list.

### 44. https://abdallahelsayed.me/
- Live. Abdallah Mohamed, full-stack developer, Cairo, "Captain". EN only. Hero: "Ahoy, Matey! Hi, I'm Abdallah Mohamed, and this be the log of my voyage through the digital seas."
- Sections: Captain's Log / About, The Journey, Treasures & Spoils (projects), The Arsenal (tools, repeated), Messages from the Sea (testimonials in bottles, click to uncork), Parley (Contact).
- Standout: the pirate theme is carried through every label and the testimonial interaction (click to uncork a bottle) is genuinely memorable. Flaw: project details were thin in the extracted text, and the tool list repeats; the theme risks hiding the work.

### 45. https://mostafa-elkholy.vercel.app/
- Live. Mostafa Ahmed ElKholy, backend developer, Laravel. EN only. Hero: "Backend Developer specializing in production-grade Laravel platforms — multi-tenant SaaS, secure REST APIs, MySQL optimization, and RBAC. I turn ideas into a fast, secure data vault."
- Sections: Projects (Ascend Quran Academy, Washy multi-tenant SaaS, Core gym SaaS with isolated DB per branch, Atelier Jany tailoring, Kivo Store footwear, Medical App, E-Commerce Backend API, University Management System), Technical Skills, Experience & Education.
- Standout: 8 real products, each with a one-line business description and an exact stack (Laravel 12, PHP 8.2+, MySQL, stancl/tenancy, Reverb), plus production experience (10,000+ users on a legal platform, 5 concurrent projects). Flaw: no prices, no live demos in the extract, and the projects are cards, not case studies.

### 46. https://portfolio.mada69.tech
- Live. Ahmed Hamdy, automation developer, Ras Al Khaimah. Arabic RTL only. Product: Sahylak, "turn social media messages into confirmed bookings".
- Sections: How it works (4 steps: client messages / bot replies and takes the order / reminder before the appointment / rating after), Products (Customer service bot, Order bot, Sales/bookings bot), Real proof (live barber bot, November 2026: 7 confirmed bookings, 250 AED revenue, 2 bookings after hours, 4.9/5), Before/after chat, Sectors (clinics, salons, cafes, restaurants, visa offices, online shops, gyms, workshops, pitches, lesson centres, spa), FAQ, About the owner.
- Standout: the single best model in this batch for Ghassan. Real numbers from a live bot, a before/after conversation, sector-specific copy, a live trial on Instagram, and Arabic as the default language. Flaw: no prices on the page (price agreed on WhatsApp), and it is a product landing page, not a personal portfolio, so the owner is a footnote.

### 47. https://portfolio-1-3.vercel.app
- Live. Youssef Kamal Hendy, cybersecurity specialist & SOC analyst, Sohag. EN only. Hero: "Cybersecurity Specialist & SOC Analyst… working across both sides of the fence — offensive security (red team) and defensive security (blue team / SOC)."
- Sections: Technical Expertise (Red Team, Blue Team/SOC), Verified Certifications (DEPI SOC pending, Red Team 60h, FortiGate, Cisco CCNA, Huawei Cloud, each with a Drive certificate link), Vulnerability Research & PoC (Reflected XSS on production media platforms, with recon / bypass / impact steps), Contact.
- Standout: certifications are labelled Verified / Pending honestly, and the vulnerability write-up shows method, not just a finding. Flaw: only one vulnerability write-up is shown in the extract.

### 48. https://ahmedinnov.com
- Live. Ahmed Mohamed, senior Flutter & Laravel developer, Founder & CTO, Ahmed Innovation. EN only, with Arabic RTL mentioned as a capability. Hero: "Senior Flutter & Laravel Developer · CTO — I help startups and product teams ship iOS, Android & Web apps that users love."
- Sections: stats (47+ apps, 6+ years, 4.9 stars, 7 live apps, 73K+ AI chats), timeline 2019-2025, "I build the whole system, not just the screens", Toolkit (41 technologies, including Paymob/Fawry/Kashier/Vodafone Cash), "What are we building?" WhatsApp picker, Experience, Services, Process (Discovery call / Proposal / Build in 2-week sprints / Launch & handover), Contact.
- Standout: the WhatsApp picker (pick a project type, get a ready-to-send message) and the founder timeline turn a portfolio into a sales page; the Araby Bot (Arabic AI sales agents, 73K+ conversations) and El Matajer (Arabic SaaS store builder, 9 Arab markets) prove Arabic product work. Flaw: very long, and the sheer number of claims needs the case studies to back it up.

### 49. https://portfolio.ashh.me
- Live. Mohamed Ashraf, full-stack engineer & technical lead, Cairo. EN only. Hero: "System Architect — How I work: scroll down through the stack. Each layer has one rule I don't break."
- Sections: How I build, layer by layer (Interface / Services / Data / Infrastructure / Ship), Projects (Elsewedy Industrial Development, Murshiduk agricultural guidance for 300k+ users across MENA, Infinity EV), Who you'll work with, Services (Product builds, Architecture & integrations, Ongoing support).
- Standout: the layered scroll (one rule per layer: "Data outlives the code", "Make deploys boring") is the most elegant structure in the batch, and Murshiduk at 300k+ users is a real scale proof. Flaw: only 3 projects are shown, and the text extract gives no stack or contact details.

### 50. https://elnegmsec.vercel.app
- Live. ElnegmSec, bug hunter. EN site with one Arabic line ("إنها أسرار شركات"). Hero: "Case Files — Classified Dossier. Mission: Hunt · Report · Harden · Disclose responsibly."
- Sections: Case Files, Writeups / Notes from the Desk (W-01 The lock was real, W-02 Where the permission ends, W-03 Notes are not findings), Tools (one own tool, Task Analyzer, plus an index of what he looks for), About / The Subject (file 01, black bars that open on tap), Field Notes / How the Hunt Works (5 steps), Read first (scope, proof, disclosure rules).
- Standout: the strongest theme in the batch; the write-ups teach method ("check the lock, not the curtain", "an observation is not a vulnerability") and the ethics section builds trust. Flaw: deliberately anonymous and secretive, which works for bug hunting but would hide Ghassan's identity and clients.

### 51. https://drive.google.com/file/d/1bxwnxSB7SDpFca33KvXxfXh2OAbSsXyY/view?usp=drivesdk
- Separate: Google Drive PDF, not a portfolio site. Title "Yassir Muhammad - Portfolio.pdf". Content was not extractable from the fetch beyond the title and a preview image.
- Standout: a PDF is portable and printable. Flaw: no headline, sections or language could be verified; a PDF link alone is not a portfolio.

### 52. https://danverse.ai
- Live. DANVERSE, artist-led creative studio for film, CGI & AI. EN only. Hero: "WE ARE AN ARTIST-LED CREATIVE… We craft work that defines the now and shapes what is next."
- Sections: Featured work (In Play, See Beyond, Straight Up, Signal, Free Fall, Second Skin, each with disciplines), About / Curiosity (4 statements), Clients (Louis Vuitton, OnePlus, Chanel, Glossier, La Mer, L'Oreal, Dior, Oppo, The North Face, 88rising, Oribe), Services, Contact.
- Standout: project posters as the whole visual language, and a client list that does the credibility work in one line. Flaw: a studio site, not a personal portfolio; no individual, stack, or process is shown.

### 53. https://eng-abdo402.github.io/portfolio/
- Live. Abdelrahman Mostafa, networking / ICT student, New Cairo Technological University. EN only. Hero: "Networking — ICT Student | Certified Network Security Fundamentals (CNSF) | Passionate about Networking, Network Security and IT Infrastructure."
- Sections: About, Education, Certificates (4, with images and numbers), Technical Skills (Networking, Network Security, IT Infrastructure, Programming, Web, Databases & Tools), Experience & Training (GUPCO, SOPC, GPC petroleum companies), Projects (Enterprise Network Design, AI Plant Doctor, Desktop POS, School Result System, University Management System), Contact.
- Standout: real industrial training (petroleum companies, 70 hours, Excellent grade) and certificate images with issue dates and numbers. Flaw: a standard CV-style layout; the projects are short paragraphs with no live links or outcomes.

### 54. https://bakroffical.com
- Live. Bakr ElSayed, software engineer & digital product builder. EN only. Hero: "Software Engineer & Digital Product Builder — I build software, digital products, and useful things for developers and creators."
- Sections: About (Clean Architecture, Performance First, User Experience), Selected Work (Terhal travel platform for football match trips), Featured Products (Nexa free SaaS template, Nexa Pro $29), Experience / Current Focus (Frontend Next.js/React/TS, Backend Laravel/PostgreSQL, Mobile Flutter/Firebase), Contact.
- Standout: selling templates (free Nexa, $29 Nexa Pro) turns the portfolio into income, and Terhal is a niche product with a clear audience. Flaw: only one client project is shown; the rest is products and templates.

### 55. https://ahmed-frontp.vercel.app/
- Live but thin. Ahmed Hassan Sayed, full-stack developer. EN only. Only extractable text: name and "WEB DEVELOPER PORTFOLIO".
- Standout: none verifiable from the fetch. Flaw: no headline, sections, projects, skills or contact in the extracted text; it reads as a placeholder.
