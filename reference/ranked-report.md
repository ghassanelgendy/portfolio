# Ranked portfolio report - 376 comments, re-checked and deep-inspected

Post: https://facebook.com/groups/253583927080658/permalink/1165173772588331/
Post title: "كل حد يحط portfolio بتاعه نتفرج عليه"
Group: مليون مبرمج مصري (253583927080658), public group
Checked: 2026-12-02, re-check 17:19 EET, deep inspection 17:21-17:22 EET
For: Ghassan Elgendy, https://ghassan.online - level up, professional, with Arabic

## Method, and what Facebook actually gave us

- Post read via the Facebook integration failed: 404, post not available to this account. Browser sign-in also failed: saved login rejected, "Wrong credentials".
- Workaround that worked: `post comments read` for the post ID returned all top-level comments, no sign-in needed. Re-check on 2026-12-02 17:16 EET returned the same 231 top-level comments, 0 added, 0 removed. Replies went from 84 to 85.
- Reactions are NOT in the comments read. They were fetched separately, one call per comment ID, via `post reactions read --post-id <comment id>`. That works for comments. All 231 were fetched on 2026-12-02 17:19 EET.
- Post reactions: 84 total, 65 Like, 18 Love, 1 Haha.
- Comment reactions total: 208. Zero-reaction comments: 155 of 231. So 67% got no reaction at all.
- The 376 in the user's count is not what the integration returns: 231 top-level + 85 replies = 316. The other 60 are likely deleted, hidden, or a stale Facebook count. Nothing was invented to fill it.
- Author names: Facebook returned none for these comments.
- Site inspection: browser.open, exact URL verbatim, read-only, one at a time, with 60-90s waits after 429 rate limits. A site marked thin may look richer in a real browser, but a crawler and a recruiter skim see the same thin page, so that is itself a finding.
- Files in this folder: all-comments-v2.json, comment-reactions.json, ranked-by-reactions.md/.json, batch1-4-findings.md, deep-top10.md, deep-top11-30.md, deep-arabic.md, urls.txt, batch1-4.txt.

## Ranking by Facebook reactions - top 30

Rank is by total reactions, then reply count as tiebreaker. Reaction breakdowns are in ranked-by-reactions.md.

1. 49 reactions (35 Love, 13 Like, 1 Wow), 12 replies - https://tomdev-understory.pages.dev/site/ - "علي قدي"
2. 19 reactions (14 Love, 5 Like), 14 replies - https://bishoy-adly.vercel.app/ - "تحت الإنشاء"
3. 9 reactions (4 Love, 5 Like), 3 replies - https://ibrahim-omran.github.io/ - "حاجه بسيطه"
4. 6 reactions (3 Love, 2 Like, 1 Haha), 1 reply - https://seifmoustafa.portfolio-platform.scripe.org/ - "لسة بظبطه"
5. 6 reactions (3 Love, 3 Like), 0 replies - https://mohamed-emad-astro.vercel.app
6. 5 reactions (4 Love, 1 Like), 3 replies - https://ahmed-asem-portfolio-72423.web.app/
7. 5 reactions (4 Love, 1 Like), 2 replies - https://omar-khaled.vercel.app/
8. 4 reactions (2 Love, 2 Like), 7 replies - https://farghaly.dev
9. 4 reactions (3 Love, 1 Like), 5 replies - https://ghassan.online/ - "تقييمات بقي" - Ghassan's own
10. 4 reactions (2 Love, 2 Like), 3 replies - https://my-personal-portfolio-nu-six.vercel.app
11. 4 reactions (2 Love, 1 Wow, 1 Like), 1 reply - https://abdo-amr10-portfolio.vercel.app
12. 4 reactions (2 Love, 2 Like), 0 replies - https://portfolio.shalabyziad94.workers.dev/
13. 3 reactions (2 Love, 1 Like), 0 replies - https://minaboules.com/ - "شغلي المتواضع"
14. 3 reactions (3 Like), 0 replies - https://ahmedmomen.site
15. 3 reactions (1 Love, 2 Like), 0 replies - https://ahmedhmada.com
16. 2 reactions - https://amir-elrifai.vercel.app/
17. 2 reactions - https://salahyasse346-collab.github.io/My_Portfolio/
18. 2 reactions (2 Haha) - http://localhost:25786 - "ايه رايكوا بامانه" - not a live site, a joke
19. 2 reactions - https://ahmedsingap.com
20. 2 reactions - https://mohammed-siddiq.lovable.app - "دي البورتفوليو بتاعتي لو عجبك شغلي ابعتلي"
21. 2 reactions - https://devmartha1.github.io/personal-portfolio/
22. 2 reactions - https://engminaashraf.vercel.app - "علي قدي"
23. 2 reactions - https://eslamelfarportfolio.vercel.app
24. 2 reactions - https://eltabarani.com/ - "انا مدونة" - Arabic blog, not a portfolio
25. 2 reactions - https://islam-abdelkarim.vercel.app/
26. 2 reactions - https://joo-portflio.vercel.app/
27. 2 reactions - https://ahmedmobileportfolio.pages.dev/
28. 2 reactions - https://youturkeytech.org
29. 2 reactions - https://0xwo1vreen.github.io
30. 2 reactions - https://ahmed-karim-portfolio.pages.dev/

Full 231-rank list is in ranked-by-reactions.md.

## What reactions actually measure - read this before copying the top

Reactions do NOT rank site quality, and they do NOT rank client conversion.

- The most reacted site, TomDev at 49, is thin in a text fetch: Arabic-only hero, 4 shallow project cards, duplicated-looking links, no numbers, no pricing, no FAQ.
- The thinnest site in the top 10, Farghaly at rank 8, has the most replies (7) and 4 reactions.
- The strongest sites in the top 10, Seif Moustafa and Ahmed Asem, have 5-6 reactions.
- The best-converting sites from the earlier sweep, public pricing, FAQ, free audit, mostly got 0-1 reactions. Pricing does not earn Love, it earns clients. Do not confuse the two goals.
- Islam Abdelkarim, the best backend proof in ranks 11-30, got 2 reactions, the same as a localhost joke, a 27-line CV with no projects, and two unreadable sites.
- Love dominates the top: TomDev 35 Love of 49, Bishoy 14 Love of 19. People Love a humble ask, not a boast.

So use reactions for one thing only: what tone makes this community click Love and reply. Use the quality sweep for what makes a client hire you.

## Tone outcome, deep inspection - top 10

Full detail in deep-top10.md.

- Humble on Facebook, confident on the site. Top comments are modest to self-deprecating: "علي قدي", "حاجه بسيطه", "لسة بظبطه", "تحت الإنشاء", "شغلي المتواضع". The sites behind them state numbers, shipped apps, and founder roles. Love rewards the humble ask, not a boast. Ghassan's "تقييمات بقي" follows the same pattern.
- Arabic, especially Egyptian colloquial, is the differentiator in the thread, not on most sites. Only #1 TomDev is Arabic-only on the site. Only #5 Mohamed Emad has Arabic lines under English headings. Only #10 Saad sells AR/EN as a service. The other 7 are English only, with Arabic only in the Facebook comment or a language line.
- The visitor is rarely addressed. The hireable exceptions address him directly: TomDev "احكيلي عن مشروعك", Mohamed Emad "تحتاج مساعدة في مشروعك", Saad "for your business" / "Let's talk about your idea", Ibrahim "Say hello", Omar Khaled "Write to me".
- Quality words are plain, not grand: "shipped", "working", "fast", "clean", "depth", "boring parts", "evidence", "problem". The one grand claim, Omar Khaled's "100% client satisfaction", is the least believable.
- No top-10 site showed pricing or FAQ in the fetch. That is still open.
- Steals for Ghassan, top 10: (1) Arabic-first hero plus bilingual service headings, TomDev's Arabic hero promise, Mohamed Emad's EN heading plus Arabic line, Saad's named service "Arabic and English (RTL) Sites". (2) Proof in a receipt plus Selected Evidence, Ibrahim's receipt, Ahmed Asem's "Selected Evidence" with a Problem per project, Seif's scroll case studies plus 4-step How I work. (3) A framed, interactive experience instead of a list, Bishoy's rooms, Ibrahim's flip polaroids and draggable laptop stickers, Seif's slow-scroll case studies. Keep the terminal identity, but make it a place, a terminal where each command opens a case study, or rooms for Cloud, Automation, AI, ERP.

## Tone outcome, deep inspection - ranks 11-30

Full detail in deep-top11-30.md. Coverage: 20 ranks, 16 readable live sites, 2 unreadable, 1 localhost, 1 Arabic blog.

- Split voice is the pattern here. On Facebook: humble to self-deprecation, "شغلي المتواضع", "علي قدي" twice, "دي البورتفوليو بتاعتي لو عجبك شغلي ابعتلي", "ايه رايكوا بامانه". On their own sites: formal, credential-heavy English, "scalable back-end systems", "intelligent, multi-platform solutions", "evolve into a Technical Lead".
- Exceptions who do not split: Ahmed Singap (rank 19) code-switches naturally, "ضمن فريق قوي", "تحت ضغط الوقت", "خارج منطقة الراحة". Ahmed Momen (rank 14) has Arabic testimonials in colloquial Egyptian, "الجرافيك عظمة", "جامد جدا يا هندسه". Eltabarani and YouTurkey (ranks 24, 28) write Arabic first with English terms inside Arabic sentences.
- Arabic on the site itself, substantive, in only 2 sites in this group (ranks 24 and 28). Partial Arabic in ranks 19 and 14. All others are English-only on site, even when they sell Arabic/RTL products.
- No pricing and no FAQ on any site in this group. Nobody talks about price, delivery, or process. DEPI/NTI/ITI and training hours are the shared credential language.
- Steals: (1) Islam Abdelkarim (rank 25), a live checkout trace, "REQUEST POST /checkout ... RESPONSE 200 OK, 82ms", and "Good systems feel calm because you can see them working." Steal a live trace/status for Servixa ERP, Hermes, or an n8n automation. (2) Ahmed Singap, natural AR/EN code-switching inside his own story, plus named 1st-place DEPI proof. Do not make Arabic only a separate translated page, let Egyptian Arabic live inside the English narrative. (3) Eltabarani + YouTurkey, Arabic-first teaching voice, "لا تحفظ الكود. شاهده وهو يعمل.", "كل ما تحتاجه لتفهم، لا لتحفظ." Steal an Arabic "how it works" section in plain Egyptian with a live demo. Smaller steal: Mina Ashraf's "I don't publish invented reviews" trust line.
- Avoid: portfolios with no work or no readable text, template Lorem ipsum testimonials, anonymous testimonials, self-assessed mastery percentages 94-98%, counters reading zero, and skills/achievements sections longer than the projects themselves.

## Tone outcome, deep inspection - Arabic

Full detail in deep-arabic.md. 12 best Arabic sites, all live on 2026-12-02.

- Real Arabic body copy exists on only 5 of the 12: Mahmoud Gebril, Sahylak, Karim Gamal, Ibrahim Fares, Elshemy. Kodmora, Sadek, Saad, Arqam, and Mohamed Emad claim bilingual, but the Arabic you can read is thin or absent. Do not claim Arabic is native while the Arabic page is missing.
- Two registers dominate: Egyptian colloquial for shop owners (Mahmoud Gebril, Sahylak), formal MSA for company buyers (Karim Gamal, Ibrahim Fares, Elshemy). No site mixes انت and حضرتك on one page.
- Price is handled 4 ways: public range plus calculator (Karim, 3,000-15,000 EGP), public tiers (Elhabib, 5,000 / 7,000 / from 8,000 MAD), one clear price plus 50/50 (Mahmoud Gebril), agreed on WhatsApp first with no surprises (Sahylak, Ibrahim Fares).
- Deposit stated plainly: 50% to start (Mahmoud), 70% deposit (Elshemy), fixed first milestone (Kodmora).
- Guarantee is always concrete: 2 months free fixes (Ibrahim), 1 month free maintenance (Mahmoud), 30-90 days support (Elhabib), lifetime use (Elshemy).

5 Arabic copy rules for Ghassan:
1. Write Arabic first, do not translate English. Style: "أحوّل فكرتك إلى نظام يعمل فعلًا", then EN to match it, not word-for-word.
2. Use Egyptian colloquial for shop owners, formal MSA for company buyers, do not mix them. Colloquial style: "هتتكلم معايا أنا على طول". Formal style: "نتفق كتابيًا على ما سيُبنى، والسعر، وموعد التسليم".
3. Talk to one person, انت for warmth or حضرتك for respect, stay in that register. Style: "انت شايف كل اللي بيحصل", or "حضرتك ترسل العربون".
4. State price, deposit, and delivery in Arabic, with steps. Style: "سعر واحد واضح بعملتك، 50% عشان أبدأ، و50% لما تستلم وتجرب".
5. Offer one free first step in Arabic, and name the guarantee in months. Style: "اطلب مراجعة مجانية", "شهرين مجانيين لإصلاح أي مشكلة", "أول شهر تعديلات وصيانة ببلاش".

Top 3 sites to copy for Arabic:
1. https://mahmoudgebril.dev/ar/ - best Arabic voice, colloquial hero, one price, 50/50, one free month, free CRO review or demo.
2. https://ibrahimfares.dev/ - best Arabic-only personal portfolio, clear MSA, a number on every project, actual role per project, written agreement, 2 months free fixes.
3. https://portfolio.mada69.tech - best model for Ghassan's WhatsApp AI agent service, Arabic RTL, sector tabs, before/after chat, live numbers from a real bot, live trial on your phone before payment.
Honourable mentions: https://Elhabib.dev for conversion structure and honest no-guarantee line, and https://elshemy.me for the long FAQ in formal Arabic with حضرتك.

Other Arabic models from the earlier sweep, with low reactions but high quality: https://Kodmora.com (bilingual by design, "Arabic is native, not translated", process with timelines, FAQ), https://karim-gamal.vercel.app (Arabic-first, cost calculator, instant PDF quote), https://arqamrashed.com/ (bilingual RTL tool, Acts narrative, demo mode).

## Overall outcomes for ghassan.online

- Reactions winner: TomDev, Arabic-only, humble comment, outcome hero in Egyptian Arabic, "ببني مواقع بتشتغل وإنت نايم", CTA "احكيلي عن مشروعك". Copy the tone and the hero promise, not the thin cards.
- Quality winners, low reactions: Kodmora, Elhabib, Mahmoud Gebril, Sahylak, Karim Gamal, Ibrahim Fares, Islam Abdelkarim, Abanoub Essam (API-response hero, closest AI/cloud model), Mohamed Mahmoud (Skills Constellation), Elhussieny, Hazem.
- Ghassan's rank: 9th by reactions (4, 3 Love, 1 Like, 5 replies), and in the earlier quality sweep his site was clean but English-only, text-heavy, projects listed not shown. The gap is not charm, it is proof and Arabic.
- Plan, from the earlier report, still stands, now with tone added:
  - Real EN/AR switcher, Arabic written natively in Cairo font, full RTL, /ar as a real route. Hero in Egyptian Arabic promising an outcome, plus bilingual headings for Cloud, Automation, AI Agents, ERP.
  - Replace the long project list with 4 flagship case studies only: Servixa ERP, lifeOS, aws-cu.tech, Hermes / WhatsApp AI agent. Each: Problem, Built, Stack, Result, live link, real screenshot. Use real verified numbers only.
  - Add a receipt strip with real numbers, and a live trace/status where it fits, Servixa ERP, Hermes, or an n8n automation, in the Islam Abdelkarim style.
  - Add Services by outcome with timeline, deliverables, and a contact step. Add public starting prices in EGP if you want that, with deposit and guarantee in Arabic, 50% to start, 2 months free fixes style.
  - Add Process, 4-5 steps, plus FAQ, plus a free offer, for example a free AWS cost audit, since you already sell that on Fiverr.
  - Keep it crawler-readable. Several of the flashiest sites returned almost no text in a fetch.
  - Talk to one person, انت or حضرتك, do not mix. Use Egyptian colloquial for shop owners, formal MSA for company buyers.
  - Do not add a 100% claim, do not publish invented reviews, do not ship "Project Title / Project description here" placeholders.

## Batcave push

This report plus the old report files in this folder were pushed to batcave on 2026-12-02, see the delivery message for the exact paths and md5 checks. Local folder: ~/workspace/freelance/portfolio-376/
