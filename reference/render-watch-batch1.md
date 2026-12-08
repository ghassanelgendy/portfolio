# Render watch — batch 1 (2026-12-07, live browser)

Watched 5 sites render in a live browser, scrolling and using the interactions each site invites. Corrects text-fetch claims where noted.

## 1. Islam Abdelkarim — https://islam-abdelkarim.vercel.app/
- Checkout trace card (POST /checkout, 82ms, 200 OK) is STATIC, not animated: identical progress-bar position and "62MS" label in screenshots ~8s apart. The earlier "animated/live trace" claim is wrong; it is a still illustration.
- What does move: marquee band, and stats counters that count up on scroll into view (seen mid-count at 19,407+ and 39%, settling at 3+ years, 40% faster, 20,000+ requests, 4+ platforms, 1+ live products). Hero orbit diagram around API GATEWAY looked static.
- Minor: duplicate tiny category labels under Sandenk / Reo Manga project badges.
- Verdict: restrained and clean, but the trace is a picture.

## 2. Ibrahim Omran — https://ibrahim-omran.github.io/
- Clicking a polaroid flips it (clean 3D flip) to a text back with stack chips and GitHub button; click again flips back. Dragging the red Flutter sticker across the laptop lid works, stays where dropped, slightly rotated.
- Three polaroid images briefly loading on first paint, decoded within seconds. Nothing broken.
- Verdict: most genuinely interactive of the five, tactile and snappy.

## 3. Bishoy Adly — https://bishoy-adly.vercel.app/
- 8 rooms/episodes, each introduced by a full-screen title card with a slowly rotating sunburst ring that scrolls away as content slides in. Marquee bands between sections. Transitions smooth and consistent.
- Rooms are still a template with placeholders visible: dev-mode banners ("ADD BRAND-GROUPED DESIGNS IN src/data/designs.js"), "[Slot 01]" design placeholders, all ad metrics "PENDING", contact links pending, "Add up to 3 videos in src/data/video.js". Real behind-the-scenes photos exist in Lens/Proof rooms.
- Verdict: energetic, well-choreographed transitions, stage still dressed with placeholders.

## 4. TomDev — https://tomdev-understory.pages.dev/site/
- Intro splash (cartoon character under a lamp, Skip button) auto-advances to hero. Arabic hero headline reveals word by word with blur-to-sharp fade, then settles sharp. After that hero illustration is static; sections fade in on scroll; "01 / 04" to "04 / 04" counter tracks scroll progress.
- Large empty gap (~250px blank cream) between About and Contact sections.
- Verdict: charming intro and headline reveal, minimal motion afterwards.

## 5. Seif Moustafa — https://seifmoustafa.portfolio-platform.scripe.org/
- Step-through title sequence (SCRIPE / BTD / ASTRAFLOW panels with progress bar, advanced with Enter). Hero: giant serif name, tilted floating cards, ticker marquee.
- Case studies are a scroll-pinned sequence 01/05 to 05/05: each pins full-screen and slides/crossfades to the next, with a 5-segment progress rail on the right edge and an "0X/05" counter. Smooth throughout. Nothing broken observed.
- Verdict: most polished scroll choreography of the five, cinematic and deliberate.

Full-page PDF captures saved with the browser task outputs (browser-task:3b1f8723-d276-522e-9ab3-25cff0da10f8), files f1-f5 in order.
