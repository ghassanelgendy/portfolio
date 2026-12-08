# Deep inspection: portfolios ranked 11-30 by Facebook reactions

Source: post https://facebook.com/groups/253583927080658/permalink/1165173772588331/
Ranking file: `~/workspace/freelance/portfolio-376/ranked-by-reactions.md`, re-checked 2026-12-02 17:19 EET.
Total comment reactions in the whole post: 208. 155 of 231 top-level comments got zero reactions.
This group, ranks 11-30: 4, 4, 3, 3, 3, then fifteen sites at 2 reactions each. So the whole band is separated by 1-2 reactions. Reaction count here is almost noise, not quality.

Method: each URL fetched with `browser.open`, exact URL verbatim, read carefully, hero, About, projects, services, pricing, FAQ, contact. No sign-in, no likes, no comments, no purchases. Short Arabic phrases only, a few words each, never long passages.

## Counts

- Ranks attempted: 20 (11-30)
- Readable live portfolio sites: 16
- No extractable content in the fetch: 2, rank 23 eslamelfarportfolio.vercel.app, rank 26 joo-portflio.vercel.app. Recorded as unreadable, not proven dead.
- Not fetched, by instruction: 1, rank 18 http://localhost:25786, a localhost link, not a live site.
- Not a portfolio: 1, rank 24 eltabarani.com, an Arabic programming blog.
- Pricing on any site in this group: 0. FAQ section on any site: 0.
- Arabic on the site itself, substantive: 2, rank 24 (Arabic-only blog) and rank 28 (Arabic-first learning site). Partial Arabic on site: rank 19 (bilingual title plus code-switched Arabic inside English achievement text) and rank 14 (Arabic testimonials from other people, not the author's own voice). Every other readable site is English only, even when the author lists Arabic as a language, or sells Arabic/RTL products.
- Arabic in the Facebook comment only, not on the site: ranks 13, 20, 22, and 18. That split, humble Arabic on Facebook, formal English on the site, is the dominant pattern in this group.

## Summary table

| Rank | Reactions | URL | Language on site | Tone, 3 words | One steal for Ghassan |
|---|---|---|---|---|---|
| 11 | 4 | https://abdo-amr10-portfolio.vercel.app | EN only | Formal, earnest, enterprise | One deep AI-to-SQL case study, with the guardrails named (SELECT-only, branch filtering, self-correction) |
| 12 | 4 | https://portfolio.shalabyziad94.workers.dev/ | EN only | Plain, quiet, CV-like | Nothing to steal; a warning, a 27-line CV is not a portfolio |
| 13 | 3 | https://minaboules.com/ | EN only | Poetic, polished, confident | Paired opposites as section titles, "Thoughtful websites. Distinctive experiences." |
| 14 | 3 | https://ahmedmomen.site | EN, Arabic testimonials | Artistic, warm, teacherly | 20 real Arabic testimonials in colloquial Egyptian, as social proof |
| 15 | 3 | https://ahmedhmada.com | EN only, thin fetch | Quiet, workmanlike, B2B | "one clean commit at a time", plus B2B SaaS and POS framing |
| 16 | 2 | https://amir-elrifai.vercel.app/ | EN only, thin fetch | Serious, technical, terse | Clean Architecture as a repeated promise, not a skill list |
| 17 | 2 | https://salahyasse346-collab.github.io/My_Portfolio/ | EN only, lists Arabic | Terminal, direct, proof-led | Terminal commands as navigation (whoami, skills --list, ls ./projects), with a real bug write-up |
| 18 | 2 | http://localhost:25786 | Not fetched | Joking, self-aware, humble | Nothing to steal; the Haha reactions were for the localhost joke |
| 19 | 2 | https://ahmedsingap.com | EN title, Arabic code-switch | Proud, grateful, narrative | Natural AR/EN code-switching inside achievements, plus a named 1st-place DEPI proof |
| 20 | 2 | https://mohammed-siddiq.lovable.app | EN only | Ambitious, warm, student | A named career goal, "AI-Powered HealthTech Architect", instead of a generic title |
| 21 | 2 | https://devmartha1.github.io/personal-portfolio/ | EN only | Practical, honest, learning | "Practical and project-based" as an explicit method, plus a 98% training score |
| 22 | 2 | https://engminaashraf.vercel.app | EN only | Ambitious, maximalist, formal | The honesty line on testimonials: "I don't publish invented reviews" |
| 23 | 2 | https://eslamelfarportfolio.vercel.app | Unreadable | Unknown | Nothing; no extractable content |
| 24 | 2 | https://eltabarani.com/ | Arabic only, blog | Playful, teacherly, metaphorical | Arabic metaphors for hard topics, "تحمل سيفك", "المعركة الأزلية", "مصنع المصانع" |
| 25 | 2 | https://islam-abdelkarim.vercel.app/ | EN, Arabic in products | Calm, senior, client-first | A live checkout trace, and "Good systems feel calm because you can see them working" |
| 26 | 2 | https://joo-portflio.vercel.app/ | Unreadable | Unknown | Nothing; no extractable content |
| 27 | 2 | https://ahmedmobileportfolio.pages.dev/ | EN, Arabic product names | Quiet, workmanlike, bilingual products | One-line project stories with a workflow arrow, "request, assign, technician offline job, confirm and rate" |
| 28 | 2 | https://youturkeytech.org | Arabic-first, trilingual | Clear, confident, teacherly | "لا تحفظ الكود. شاهده وهو يعمل." Show the system working, do not describe it |
| 29 | 2 | https://0xwo1vreen.github.io | Quran verse only, thin | Minimal, devotional, atmospheric | A single Arabic line as identity, but not enough on its own |
| 30 | 2 | https://ahmed-karim-portfolio.pages.dev/ | EN thin, image-only | Visual, silent, unfinished | Nothing to steal; images with almost no text |

## Per-site deep notes

### 11. 4 reactions, Abd El-Rahman Amr, .NET Developer
https://abdo-amr10-portfolio.vercel.app
- Live, English only, no Arabic on site. Facebook comment was a bare link, no Arabic.
- Hero: "Junior Back-End .NET Developer and Computer Science student at Menofia University. Building RESTful APIs, MVC applications, and AI-driven SQL workflows."
- Sections: Who I am, Technical Skills (very long, grouped by .NET, database, security, architecture, frontend, tools), Education (GPA 3.2/4.0), Experience, Featured Projects (3).
- Voice: formal, earnest, enterprise. He says "I focus on building scalable back-end systems", "led back-end development", "clean and maintainable architecture". No jokes, no direct address to the visitor, no pricing, no FAQ. The reader is a recruiter, not a client.
- Best project, and the one Ghassan should study: Enterprise AI Copilot, an on-premises natural-language-to-SQL assistant at TREND Egypt. The write-up names the hard parts, not just the stack: a .NET gateway between the LLM and SQL Server, branch-level access filtering, SELECT-only SQL validation, a query self-correction loop that feeds SQL errors back to the LLM. That is exactly the kind of guardrail detail Ghassan's AI-agent work needs, and almost nobody else in this group gives it.
- Flaw: the skills section is longer than the projects. Three projects only, and the other two (MyUni Hub, E-Commerce API) are training/capstone work described in the same flat bullet style as the enterprise one. No live demo for the flagship, only a GitHub/demo link on the capstone.
- Verdict, steal: one deep AI case study with the guardrails named. Avoid: letting a skills inventory bury the projects.

### 12. 4 reactions, Ziad Shalaby, Full-stack Django/Angular
https://portfolio.shalabyziad94.workers.dev/
- Live, English only, 27 lines in the fetch. Facebook comment was a bare link.
- Hero: "Full-stack developer specialized in Django and Angular. Interested in web development, open-source software, and building clean, practical tools that solve real-world problems."
- Sections: effectively none. A short intro, "I focus on writing clean, maintainable code and delivering real value", a line about the gym, a contact table (name, Egypt, phone, email, LinkedIn, GitHub, Damanhour University, "Open to remote & freelance work"). No projects, no skills list, no experience, no case studies in the fetch.
- Voice: plain, quiet, modest. "Clean, maintainable code", "real value", "well-structured, user-friendly products". No claim he cannot back up, but also no proof of anything.
- Flaw: this is a CV contact card, not a portfolio. It got 4 reactions, the same as rank 11, which proves reaction count is not a quality signal in this post.
- Verdict, steal: nothing. Avoid: publishing a portfolio with no work on it.

### 13. 3 reactions, Mina Boules, Developer, Designer, Educator
https://minaboules.com/
- Live, English only on site. Facebook comment: "شغلي المتواضع" (my humble work). That humility is not on the site at all.
- Hero: "Thoughtful websites. Distinctive experiences." / "I bring design and code together to create websites with clarity, character and purpose."
- Sections: Selected work (4 projects, "Different brands. Distinctive stories."), About ("A curious mind. A builder at heart."), Expertise (7 areas), Professional experience, "AI in my workflow" ("Human direction. AI possibilities."), SEO, Technical content, Achievements, Certificates, Personal information.
- Voice: poetic, polished, confident, the most literary in this group. Paired phrases everywhere: "Different skills. One vision.", "People, teams. Shared ambition.", "Built to be found. Made to perform.", "Build it. Share what you learn.", "Work that adds up."
- Numbers: "5+ Years of experience, 100+ Completed projects, 50+ Clients" in one place, but "38 Websites I have worked on" and "13 Industries represented" in another. The two counts do not obviously agree, and no project gets a result metric. He is an educator and instructor (IT Sharks), and lists awards (National Programming Champion, Ismailia Gold Medalist), plus a German A2 certificate and a Certified International Trainer certificate.
- Flaw: beautiful language, thin proof. No case study, no before/after, no pricing, no FAQ. The AI section lists tools (ChatGPT, Codex, Canva, Claude) rather than outcomes.
- Verdict, steal: paired-opposite section titles as a voice device. Avoid: poetic copy with no project result behind it, and numbers that do not reconcile.

### 14. 3 reactions, Ahmed Momen, Software Engineer and Creative Director
https://ahmedmomen.site
- Live, English site, Arabic testimonials. Facebook comment was a bare link.
- Hero: "A. Helping brands shine" / "My goal is to CATCH EYES" / "Since the age of 15, I've been drawn to art, programming, and animation."
- Sections: Show Case, courses through the Binexel platform, a learning platform ("See it. Get it.", animated films that turn complex concepts into an easy visual learning experience), an app coming soon (Tweeno), Content Creator, Reviews (20 selected Facebook comments).
- Voice: artistic, warm, teacherly. He talks about "the balance between creativity and technology", "clean, minimal aesthetics that communicate the right message and leave a lasting impression". He addresses students, not corporate clients.
- The Arabic is all in the testimonials, in colloquial Egyptian, from other people praising him. Short phrases: "الجرافيك عظمة" (the graphics are great), "جامد جدا يا هندسه" (very cool, engineer), "حلو اوي بجد" (really very nice), "جمدان ماشاء الله عليك". One longer praise calls his code "a dramatic cinematic film". This is the best social proof in this group, precisely because it is in the audience's own dialect, not in formal English.
- Flaw: the portfolio itself is thin on engineering proof. No project case study, no stack detail, no pricing, no FAQ. The courses are the product, the portfolio is the trailer.
- Verdict, steal: 20 real Arabic testimonials in colloquial Egyptian as social proof. Avoid: letting testimonials carry the whole site while the work itself stays undescribed.

### 15. 3 reactions, Ahmed Hmada Kamal, Full-Stack Developer (MERN and Next.js)
https://ahmedhmada.com/
- Live, English only, only 12 lines in the fetch. Facebook comment was a bare link.
- Hero: "Hi, I'm Ahmed Hmada" / "Building B2B SaaS platforms and POS systems, one clean commit at a time."
- Sections: none visible in the fetch beyond the hero and a profile image. The meta description says MERN and Next.js, projects, skills, professional experience, but the fetch returned almost no text.
- Voice: quiet, workmanlike, B2B. "One clean commit at a time" is a good line, modest and craft-led, and B2B SaaS plus POS is a clear client niche, close to Ghassan's ERP work.
- Flaw: if the fetch is representative, a recruiter or crawler sees almost nothing. A good hero line cannot carry an empty page.
- Verdict, steal: "one clean commit at a time", and naming the niche (B2B SaaS, POS) in the hero. Avoid: a JS/image-heavy page with no readable text.

### 16. 2 reactions, Amir Elrefai, AI Engineer
https://amir-elrifai.vercel.app/
- Live, English only, only 17 lines in the fetch. Facebook comment was a bare link.
- Hero: "I build deep learning, computer vision, and autonomous agent systems, and structure them with Clean Architecture so they stay maintainable. I have 2+ years building AI projects."
- Sections: About me, 19 projects across computer vision, LLM agents, and backend systems, medical computer vision, multi-agent systems, advanced RAG, real-time detection pipelines.
- Voice: serious, technical, terse. No humour, no direct address, no Arabic, no pricing, no FAQ. "Clean Architecture" is the repeated promise: "keeping domain logic separate from frameworks, APIs, and storage".
- Flaw: 19 projects claimed, none described in the fetch. The number is the only proof.
- Verdict, steal: Clean Architecture as a repeated, specific promise, not a skill tag. Avoid: claiming 19 projects and describing none of them. This is the closest AI peer to Ghassan in this group, and the weakest proof of the AI peers.

### 17. 2 reactions, Salah Yasser Ali, Penetration Tester
https://salahyasse346-collab.github.io/My_Portfolio/
- Live, English only on site, but lists "languages: Arabic, English". No Arabic copy on the site.
- Hero is a terminal: "whoami" / "I'm a penetration tester and cybersecurity specialist with hands-on experience in web application security, network penetration testing and vulnerability assessment."
- Sections: "skills --list", "certs --verify" (eJPTv2, CCNA, NSE4, CCEP, Linux+, MCSA), Training and Education, "ls ./projects", contact (GitHub, LinkedIn, email, phone).
- Voice: terminal, direct, proof-led. He does not say "passionate", he lists tools (Burp Suite, Nmap, Metasploit, SQLmap, Wireshark), platforms (TryHackMe, Hack The Box, HackerOne, Bugcrowd), and one real finding: "Found a stored XSS on a live production site through manual testing. Wrote it up with attack vector, proof-of-concept, business impact and remediation."
- Projects are labs and write-ups, not client work: Active Directory Lab plus FortiGate, Encrypted Password Manager (Python, AES, Flask), Enterprise Network Design, CTF and Bug Bounty. Each is 3 bullets, problem and method, no result metric.
- Flaw: no client framing, no pricing, no FAQ, no Arabic despite listing it. The terminal theme is the same device Ghassan already uses, so it does not differentiate him, but Salah does it more consistently (every heading is a command).
- Verdict, steal: terminal commands as navigation, plus one real bug write-up with impact and remediation. Avoid: a terminal theme with no client language at all.

### 18. 2 reactions, localhost link, not fetched
http://localhost:25786
- Not fetched, by instruction. It is a localhost link, not a live site.
- Facebook comment: "ايه رايكوا بامانه" (what do you honestly think), with laughing emojis. It got 2 Haha reactions. The reactions were for the joke, a portfolio running on localhost, not for the work.
- Verdict: nothing to steal. It is useful only as proof that reaction count in this post rewards humour and timing as much as quality.

### 19. 2 reactions, Ahmed Singap, Full Stack Developer
https://ahmedsingap.com
- Live, bilingual title ("Ahmed Singap | أحمد سنجاب"), English body, with Arabic code-switched inside the achievement text. This is the only portfolio in this group where Arabic appears inside the author's own narrative, not just in a product or a testimonial.
- Hero: "Providing the best project experience" / "I'm Ahmed Singap, a Full Stack Software Engineer with experience in Website, Mobile, and Software development. I also work as a freelance developer, building innovative solutions for clients."
- Sections: Featured projects (8, very long descriptions), Work experience, Achievements (5, very long), Client testimonials (heading only in the fetch), "Let's work together / Have an idea? Tell me about it."
- Voice: proud, grateful, narrative. The achievement entries are stories, not bullets: "I'm proud to share", "Grateful that the hard work truly paid off", "This journey was full of real challenges", "Always learning, growing, and striving to build a strong future in tech."
- The Arabic code-switching is natural Egyptian mixed into English sentences. Short phrases: "ضمن فريق قوي" (within a strong team), "تحت ضغط الوقت" (under time pressure), "خارج منطقة الراحة" (outside the comfort zone), "التعامل مع المواقف المهنية" (dealing with professional situations). It reads like a real Egyptian engineer talking, not like a translated page. That is exactly the tone Ghassan wants, and almost nobody else in this group does it.
- Proof: 1st Place Nationwide, DEPI Graduate, Top Achiever in Egypt, Frontend Track, with named officials (Minister of Communications, Governor of Dakahlia, President of Mansoura University), a speech on stage, ITI Hackathon win, IEEE Top 10 Finalist. Named proof beats adjectives.
- Projects: Walaa Plus loyalty wallet and SaaS (multi-tenant, RBAC, WhatsApp, Docker, CI/CD), Educational Center Management Platform (anti-cheat, QR attendance, fees), StockScan POS and inventory, Dr. KROK medical education (bilingual English/Ukrainian, Gemini AI, Apple Pay, Google Pay, Visa), Agency 90 (Arabic, English, Dutch, German), Coupon Platform on Google Cloud. Long, detailed, sometimes bloated, with emoji checklists.
- Flaw: very long, repetitive, no numbers per project (no users, no revenue, no performance), no pricing, no FAQ. The achievements section is longer than the projects. The testimonials heading has no visible quotes in the fetch.
- Verdict, steal: natural AR/EN code-switching inside the story, plus named, dated, 1st-place proof. Avoid: letting achievements outgrow the work, and writing 8 projects at the same exhaustive length.

### 20. 2 reactions, Mohammed Ahmed Siddiq, Flutter and AI Engineer
https://mohammed-siddiq.lovable.app
- Live, English only. Facebook comment: "دي البورتفوليو بتاعتي لو عجبك شغلي ابعتلي" (this is my portfolio, if you like my work message me). Direct, colloquial, and a clear call to action in Arabic, none of which survives onto the site.
- Hero: "Hello, I'm" / "A passionate Software Engineering student and Flutter developer focused on building scalable AI-powered applications, modern mobile experiences, and intelligent healthcare solutions." / "Available for opportunities"
- Sections: About Me, Skills and Stack, Featured Projects (3, one line each), Certifications, Content Creation (@Siddiq0X, tutorials on Flutter, AI, competitive programming), Testimonials (3 quotes), "Let's build something great", contact (email, phone, WhatsApp, LinkedIn, YouTube, Facebook, Telegram, Egypt).
- Voice: ambitious, warm, student. "Driven by curiosity for AI and mobile development, with a deep love for problem solving", "Self-learner at heart". Career goal, stated plainly: "Becoming an AI-Powered HealthTech Architect, building impactful healthcare systems, and growing as a tech entrepreneur and content creator."
- Projects: Clinical Decision Support System, Healthcare Companion App, AI Study Buddy. Each is one sentence, no result, no link visible in the fetch.
- Testimonials are generic praise ("production-grade work", "felt like hiring a senior", "clear bias for shipping"), attributed to a professor, a product manager, and a startup founder, with no company or project named.
- Flaw: a named career goal is good, but the projects are one-liners and the testimonials are unverifiable. No pricing, no FAQ.
- Verdict, steal: a named career goal instead of a generic title. Avoid: one-line projects and anonymous testimonials.

### 21. 2 reactions, Martha, Frontend Developer
https://devmartha1.github.io/personal-portfolio/
- Live, English only. Facebook comment was just an emoji.
- Hero is the About section, no separate hero headline in the fetch: "I'm a Frontend Developer with hands-on experience building responsive and interactive web interfaces using HTML, CSS, JavaScript, React, and Bootstrap. I also have a background in UI/UX design."
- Sections: About me, Services (Frontend Development, UI/UX Design, Full-Stack Development), Recommendations, Resume, Skills and Tools, Projects (5), Certificates, Contact (email, phone, birthday, Cairo).
- Voice: practical, honest, learning. "My approach to development is practical and project-based. I focus on understanding how each part of an application works, solving problems through implementation, and continuously improving my technical and design skills through building real projects." She says she is "currently expanding into full-stack" and "expanding into backend", which is honest about being mid-transition.
- Proof: NTI and ITIDA Full Stack, 120 hours, score 98%, 90 technical hours plus 30 hours freelancing and professional skills. CS50x, AI Literacy (MCIT/Microsoft), ALX. Projects are small and named plainly: Bite and Delight, Dream House, Brew Café, Smart Health Dashboard, Wiki Commerce.
- Flaw: the Recommendations section includes a template testimonial that is visibly wrong, a Daniel Lewis quote from 2021 with Lorem ipsum text ("Lorem ipsum dolor sit amet..."). That single block damages trust in the whole page. No pricing, no FAQ.
- Verdict, steal: "practical and project-based" as an explicit method, plus a named training score (98%). Avoid: leaving template Lorem ipsum in a live portfolio, ever.

### 22. 2 reactions, Mina Ashraf, Full-Stack .NET and Flutter Developer
https://engminaashraf.vercel.app
- Live, English only. Facebook comment: "علي قدي" (as best I can / modestly). The site is the opposite of modest.
- Hero: "MINA ASHRAF" / "Building intelligent, multi-platform solutions with a focus on Clean Architecture." / "Available for Work, Egypt". Counters in the fetch read 0, 0, 0, which looks broken, next to "840+ hrs Training".
- Sections: About Me ("WHO I AM"), "Beyond the backend", Technical Stack, Work History, Education, Certificates and Training, Projects (8), Services, Freelance, Client Testimonials, "Let's talk", "Let's build something great".
- Voice: ambitious, maximalist, formal. "My goal is to evolve into a Technical Lead, bridging AI and web development." Skills are quantified as mastery percentages (Software Engineering 94%, Programming and Logic 95%, Database Engineering 98%), which look precise but are self-assessed and unverifiable.
- Projects: Sales Data Analysis, Superstore Dashboard, Sales Performance System, Flutter UI Templates, Dental-ERP (Next.js, Prisma, MySQL, "AI-driven insights"), Fashion E-commerce App, Tabibak healthcare booking, AqarX real estate. One or two lines each, GitHub links, no result metric.
- Best detail on the whole site, and the one Ghassan should steal: the testimonials section says "Feedback is published only with the client's clear permission, accuracy comes first. References available on request. I don't publish invented reviews. Share your project goals and I'll be glad to discuss the work, process, and relevant experience." That honesty is rare in this group, where most testimonials are anonymous or templated.
- Flaw: maximalist. Five roles (backend, frontend, data analyst, mobile, UI/UX), three training tracks, mastery percentages, 8 projects, all in one long page. The "0, 0, 0" counters and the "Request verification" buttons on certificates look unfinished.
- Verdict, steal: "I don't publish invented reviews", as a trust line. Avoid: self-assessed mastery percentages, and counters that read zero.

### 23. 2 reactions, Eslam Elfar
https://eslamelfarportfolio.vercel.app
- Fetch failed: "Page not found, page had no extractable content". Recorded as unreadable, not proven dead. Facebook comment was a bare link.
- Verdict: nothing to steal, nothing to judge. A portfolio that returns no readable text is invisible to a recruiter skim and to a crawler.

### 24. 2 reactions, Eltabarani, Arabic programming blog, not a portfolio
https://eltabarani.com/
- Live, Arabic only. Facebook comment: "انا مدونة" (I am a blog). Honest framing, it is not pretending to be a portfolio.
- Hero: "مقالات برمجة بالعربية وملخصات تعليمية" (programming articles in Arabic and educational summaries). "اختر القسم الذي يهمك وابدأ رحلة التعلم في عالم البرمجة" (choose the section that interests you and start your learning journey in the world of programming).
- Sections: article categories (12 basics, 7 OOP, 7 data structures, 4 API, 4 Git, 5 advanced databases), latest articles (Big O, Composition, UML Class Diagram, Abstract Factory, Factory Method, dated November 2026 and July 2026).
- Voice: playful, teacherly, metaphorical, in clear Arabic. Short phrases: "لا تعرف من أين تبدأ ؟" (do not know where to start?), "تحمل سيفك وعتادك" (carry your sword and your gear), "المعركة الأزلية" (the eternal battle, for backend vs frontend), "مصنع المصانع" (the factory of factories, for Abstract Factory). Technical terms stay in English inside Arabic sentences (OOP, Classes, Objects, Inheritance, Polymorphism, Data Structures, RESTful APIs, Git, Branching, Merge, Migration, ORM).
- This is the best Arabic writing in this group. It is simple, visual, and confident without boasting. It never says "I am the best", it says "here is the path, step by step, from zero".
- Flaw for Ghassan's purpose: it is a blog, not a portfolio. No About, no projects, no services, no contact, no proof of client work.
- Verdict, steal: Arabic metaphors for hard topics, and technical English kept inside Arabic sentences. Avoid: copying the format, a blog is not a portfolio, but steal the voice for Ghassan's Arabic blog/About section.

### 25. 2 reactions, Islam Abdelkarim, Senior Backend Engineer
https://islam-abdelkarim.vercel.app/
- Live, English only on site, Arabic in the products (Arabic/English learning platform, Arabic PDF reports for an Egyptian ERP). Facebook comment was a bare link, and the same URL appears again at rank 60 with 1 reaction, so it was posted twice.
- Hero: "I build the systems your business runs on." / "Good systems feel calm because you can see them working."
- Sections: a live trace, toolkit, Selected work (12 projects), Experience.
- Voice: calm, senior, client-first. The best voice in this group. "I build the APIs, workers and dashboards that let a team understand what is happening before a customer has to report it." "Make complexity legible", "Design for the next load", "Ship with a feedback loop". He talks to a business owner, not to a recruiter, and he talks about calm, not about speed or passion.
- The live trace is the standout: "REQUEST POST /checkout", "CACHE HIT merchant.settings", "JOB PaymentCaptured", "RESPONSE 200 OK, 82ms", with "Observability is a feature". It is proof you can watch, not a claim you have to believe.
- Projects are named with one line and a result where it exists: Star Misr Pro, ISP billing serving "more than 20,000 active subscribers"; Etalemai AI Learning Platform, Arabic/English, Kashier checkout, double-entry ledger; MH Group Accounting ERP, Egyptian firm, Arabic PDF reports; Employer Magazine, bilingual recruitment marketplace, Elasticsearch, AI CV tools. 12 projects, but only 2-3 carry a number.
- Flaw: the counters in the fetch read "0+, Years experience, 0%, API response-time improvement, 0+, Active ISP subscribers", which looks broken, and most projects have no metric. No pricing, no FAQ, no Arabic version despite the Arabic products.
- Verdict, steal: the live trace, and the calm client-first voice. This is the single best steal in ranks 11-30. Avoid: counters that read zero, and burying the Arabic products in an English-only site.

### 26. 2 reactions, Joo Portfolio
https://joo-portflio.vercel.app/
- Fetch failed: "Page not found, page had no extractable content". Recorded as unreadable, not proven dead. Facebook comment was a bare link.
- Verdict: nothing to steal, nothing to judge.

### 27. 2 reactions, Ahmed Hytham, Mobile Developer
https://ahmedmobileportfolio.pages.dev/
- Live, English site, Arabic product names. Facebook comment was a bare link, and the same URL appears again at rank 146 with 0 reactions.
- Hero is the Experience section, no separate headline in the fetch. First lines are work history, not a pitch.
- Sections: Experience, Skills and Tools, Project (6), Contact ("Talk with me").
- Voice: quiet, workmanlike, bilingual in the products. He does not boast, he lists what was built: "Small freelance gigs delivered with clean, maintainable mobile engineering", "PC and laptop tweaks for 100+ users", "Re-optimized existing Flutter apps for speed and smooth 60 fps scrolling".
- Projects, each one line plus a workflow: Ithraa AL-Dammam, "إثراء الدمام العقارية", real estate, bilingual AR/EN, live on both app stores; Sallahha FieldOps, "صلّحها", offline-first field service for Egyptian AC companies, "request, assign, technician offline job with proof, confirm and rate", bilingual AR/EN; MovieBook, Healgen (bilingual AI healthcare), MedCare, Cyphy Plus (encrypted ESP32 chat).
- Flaw: no hero pitch, no About voice, no pricing, no FAQ. The best project (Sallahha) is described in one workflow sentence, with no user count or result.
- Verdict, steal: one-line project stories with a workflow arrow (request, assign, offline job, confirm, rate). Avoid: starting with work history instead of a pitch.

### 28. 2 reactions, Youssef Elturkey, YouTurkey Tech, learning platform
https://youturkeytech.org
- Live, Arabic-first, trilingual (Arabic, English, French). Not a personal portfolio in the usual sense, a learning platform, but it is the best Arabic site in this group and the closest model for Ghassan's Arabic voice.
- Hero: "لا تحفظ الكود. شاهده وهو يعمل." (Do not memorise the code. Watch it working.) / "تعلّم الفرونت إند خطوة بخطوة، من «كيف يعمل الويب؟» حتى Next.js."
- Sections: interactive lessons, "كل ما تحتاجه لتفهم، لا لتحفظ." (Everything you need to understand, not to memorise.), 9 paths, "معظم الشروحات تخبرك. نحن نُريك." (Most explanations tell you. We show you.), how they teach (watch it work, learn at your pace, understand the reason, build it yourself), 3 ways to learn, About the trainer, "مستعدّ لتبدأ رحلتك؟" (Ready to start your journey?)
- Voice: clear, confident, teacherly, in plain Arabic. "اضغط تشغيل وشاهد كل سطر يُنفَّذ أمامك" (press run and watch every line execute in front of you), "لا شيء يتحرّك حتى تكون جاهزًا" (nothing moves until you are ready), "المعرفة تثبت حين تستخدمها" (knowledge sticks when you use it). He addresses the learner as "you", directly, and removes friction: "مجاني، بدون حساب" (free, no account).
- Numbers: 9 interactive lessons published, 3 languages, 4,500+ students taught, 5 educational bodies. A portfolio link is tucked at the bottom (youturkey11.vercel.app), the platform is the proof.
- Flaw for Ghassan: it is a course platform, not a portfolio. No client services, no pricing for work, no case studies.
- Verdict, steal: "Show the system working, do not describe it", and "free, no account" as a friction remover. Avoid: copying the format, but steal the Arabic teaching voice for Ghassan's Arabic sections.

### 29. 2 reactions, Ammar Ashraf, 0xWo1vreen
https://0xwo1vreen.github.io
- Live, but only 4 lines in the fetch. Facebook comment was a bare link.
- Whole readable content: the name, a Quran verse, "وَأَن لَّيْسَ لِلْإِنسَٰنِ إِلَّا مَا سَعَىٰ" (and man shall have nothing but what he strives for), and "المس الشاشة أو اضغط أي مفتاح لتشغيل الصوت" (touch the screen or press any key to play sound).
- Voice: minimal, devotional, atmospheric. The verse is a strong identity line, effort and striving, but there is no About, no projects, no skills, no contact in the fetch. It is presumably an audio/visual experience, not a readable portfolio.
- Flaw: a recruiter or crawler sees almost nothing. Identity without proof.
- Verdict, steal: a single Arabic line as identity can work, but only if the work follows it. Avoid: a portfolio that is only a mood.

### 30. 2 reactions, Ahmed Kareem, Flutter
https://ahmed-karim-portfolio.pages.dev/
- Live, but only 2 lines in the fetch, image-only. Facebook comment was a bare link.
- Readable content: the name, "Flutter Firebase", and image counters (02/06, 03/06, 01-06/06), with three avatar images.
- Voice: visual, silent, unfinished. No hero copy, no About, no projects in text.
- Flaw: same as ranks 15, 16, 23, 26, 29, a JS/image-heavy page with almost no readable text.
- Verdict, steal: nothing in text. Avoid: shipping a portfolio a crawler cannot read.

## Tone pattern in this group, and how it differs from the top of the ranking

The split is the pattern. On Facebook, this group is humble to the point of self-deprecation: "شغلي المتواضع", "علي قدي" (twice, ranks 13 and 22), "دي البورتفوليو بتاعتي لو عجبك شغلي ابعتلي", "ايه رايكوا بامانه" with laughing emojis. On their own sites, the same people switch to formal, credential-heavy English: "I focus on building scalable back-end systems", "Building intelligent, multi-platform solutions", "My goal is to evolve into a Technical Lead". The Facebook voice and the site voice do not match. The visitor meets a modest Egyptian on Facebook and a formal English CV on the site.

That is different from a good bilingual portfolio, where the voice is the same person in both languages. The only exceptions in this group are Ahmed Singap (rank 19), who code-switches naturally inside his own story, Ahmed Momen (rank 14), whose Arabic testimonials sound like real Egyptians, Eltabarani (rank 24) and YouTurkey (rank 28), who write Arabic first and let English technical terms live inside Arabic sentences.

Other tone findings in this group:

- Reactions do not track quality. Islam Abdelkarim (rank 25), the best backend proof in this group, got 2 reactions, the same as a localhost joke (rank 18, 2 Haha), a 27-line CV (rank 12, 4 reactions), and two unreadable sites (ranks 23 and 26, 2 each). Ziad Shalaby (rank 12) got 4 reactions for a page with no projects. Mina Boules (rank 13) got 3 for poetic copy with no case study. The band 11-30 is separated by 1-2 reactions, so it is timing and humour, not a quality ranking.
- DEPI, NTI, ITI, and training hours are the shared credential language. Ranks 11, 17, 19, 21, 22 all lean on DEPI/NTI/ITI, training hours (840+ hrs, 300+ hrs), and certificates. Ghassan already has stronger proof than training hours, real systems in production, AWS certs, a student group, freelance services, so he should not copy this credential-heavy tone.
- Nobody talks about price, delivery, or trust in a client way. No pricing, no FAQ, no process, no "how we work together" in this whole group. The only trust lines are Mina Ashraf's "I don't publish invented reviews" and Islam Abdelkarim's calm "Good systems feel calm". That is a wide-open gap for Ghassan.
- "Passionate" and "clean code" are the filler words. They appear on almost every site and mean nothing without a number or a trace. The sites that escape the filler are the ones with a specific mechanism: a live checkout trace, a SELECT-only guardrail, a stored XSS write-up, a workflow arrow.
- Arabic is a product feature, not a site language. Islam's Arabic/English platform, Ahmed Hytham's bilingual AR/EN apps, Ahmed Singap's multilingual client sites, Salah listing Arabic as a language, all sell Arabic work in English. Only Eltabarani and YouTurkey write Arabic first. Ghassan's opening is still open: write Arabic first, in his own voice, not as a translated version of the English site.

## Top 3 steals for Ghassan

1. **Islam Abdelkarim (rank 25): a live trace, and a calm client voice.** Steal the live checkout trace, "REQUEST POST /checkout, RESPONSE 200 OK, 82ms", and the line "Good systems feel calm because you can see them working." For Ghassan: a live trace or live status for Servixa ERP, Hermes, or an n8n automation, on the hero or on each case study, plus client-first language ("I build the systems your business runs on") instead of recruiter-first language ("passionate developer").
2. **Ahmed Singap (rank 19): natural AR/EN code-switching, plus named proof.** Steal the way Arabic lives inside the English story, "ضمن فريق قوي", "تحت ضغط الوقت", "خارج منطقة الراحة", and the named 1st-place DEPI proof with officials and a speech. For Ghassan: do not make Arabic a separate translated page only. Let Egyptian Arabic appear inside the English narrative where it is natural, and name the proof (AWS SBG, Servixa, Edux, 1st places, real clients) instead of saying "experienced".
3. **Eltabarani (rank 24) and YouTurkey (rank 28): Arabic-first teaching voice.** Steal the metaphors and the show-don't-tell rule: "تحمل سيفك وعتادك", "المعركة الأزلية", "لا تحفظ الكود. شاهده وهو يعمل.", "كل ما تحتاجه لتفهم، لا لتحفظ." For Ghassan: an Arabic "how it works" section, in plain Egyptian, that explains one system (ERP, WhatsApp agent, automation) step by step, with a live demo, not a translated English paragraph. Add Mina Ashraf's trust line as a fourth, smaller steal: "I don't publish invented reviews", in Arabic and English, with real testimonials only.

## What to avoid, from this group

- A portfolio with no work on it (rank 12), or no readable text (ranks 15, 16, 23, 26, 29, 30).
- Template testimonials with Lorem ipsum (rank 21), anonymous testimonials with no company or project (rank 20), and self-assessed mastery percentages (rank 22, 94-98%).
- Counters that read zero in the fetch (ranks 22 and 25).
- Skills sections longer than the projects (rank 11), and achievements longer than the work (rank 19).
- The Facebook/site split: humble Arabic on Facebook, formal English on the site. Pick one voice, Ghassan's own, and use it in both languages.
