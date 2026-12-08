# Render watch — batch 3 (2026-12-07, live browser)

Watched 6 sites render in a live browser, scrolling and using the interactions each site invites. Files f1-f12 in the browser task outputs (browser-task:f72d68af-a0c9-58f5-842b-e5983d17955c), hero plus key moment per site.

## 1. Mohamed Mahmoud — https://mohamedmahmoud.space/
- 5-second countdown intro ("Please wait — while I prepare the experience"), then space hero with planet backdrop, typewriter cycling ("Full-Stack Developer" to "Software Engineering" to "From the interface to the API.").
- Skills Constellation: auto-rotating 3D sphere of tech icons (TS, JS, React, CSS, PHP, Node, Laravel, MySQL). Dragging rotates it with inertia, responds immediately, layout visibly rearranged after the drag. Section-snapping scroll.
- Flaw: "Skills" nav link jumps to About instead of the constellation; constellation sits in a wide empty black band. Nothing broken.
- Verdict: cinematic and smooth, the drag feels genuinely tactile.

## 2. Omar Habib — https://omar-habib.vercel.app/
- Hero fades in only after ~5s of near-blank dark gradient, then a centered profile card with typing cursor.
- "Skill Galaxy" is a grid of cards, not a literal galaxy: stars, Legend/Master rank pills, XP values (e.g. HTML5 950/1000), pink-to-cyan gradient XP bars already filled when they entered view. Hover gives a purple glow; clicking a card does nothing.
- Flaws: slow entrance (blank hero at first), icons clipped at the card top edge mid-entrance (resolve once the animation settles), large empty black band above the galaxy heading.
- Verdict: pretty but static, the slow fade-in is the most noticeable motion.

## 3. Abanoub Essam — https://www.abanoubessam.com/
- Restrained light design. Hero star is a live API widget: "GET api.abanoubessam.com/v1/me" with syntax-highlighted JSON that types itself in with a blinking cursor and a "200 OK · 38 ms · application/json" status line. Switching the /ai tab re-fires the request, URL/status (200 OK · 212 ms) and JSON re-type live. Beside it an "Experience 7+ yrs" card and a live local-time clock (21:26, Ismailia).
- Widget briefly showed "···pending" on load, then resolved. Nothing broken.
- Verdict: the most convincing "live" motion of the six, small, fast, real. This one actually does what Islam Abdelkarim's static trace only pretends to do.

## 4. Youssef Salem — https://youssef-salem-portfolio.vercel.app/
- Most interactive site. Hero: dithered halftone portrait (Floyd/Bayer/Lines switchable) over a particle field with floating code chips; giant heading reacts to the cursor with dashed-outline letters and dimension labels. Clicking the portrait bursts particles and reveals the full-color photo. Code window tabs switch (request_cubit.dart to prayer_repo.dart, real Dart code).
- "Living Engineering Constellation" node map floats (Flutter, Dart, BLoC/Cubit, Provider). Hovering a node bursts particles, updates the detail panel ("MOBILE NODE // ACTIVE — BLoC / Cubit"), and the 3D Guardian Cat's tooltip follows ("Inspecting BLoC / Cubit").
- Flaws: placeholder text still live ("LinkedIn Add URL", contact buttons "EMAIL • PLACEHOLDER [your.email@domain.com]", "[Editable Date Range]" in Experience), and the pulse particle blob from the hero click lingers as a floating cluster while scrolling.
- Verdict: delightful and genuinely reactive, the best interactive motion of the six, let down by unfinished placeholder text.

## 5. Mohamed Ashraf — https://portfolio.ashh.me
- Gated loading screen (0-100% + "Continue" button), then a pinned scrollytelling sequence: a dotted green isometric stack of layers slowly rotates, then explodes apart as you scroll. Each layer (Interface, Services, Data, Infrastructure, Ship) separates, lights up and gets one rule. Giant "SYSTEM ARCHITECT" headline scrolls horizontally behind the diagram, then each layer gets its own full-screen moment with a right-side stage nav and a "Pause motion" control.
- Flaws: H1 "System Architect" is in the DOM but invisible in the hero until scrolling starts; the pinned sequence is very long, so reaching work/contact takes a lot of scrolling.
- Verdict: slow, deliberate and polished, the layer-by-layer scroll is the concept and it works, but it demands patience.

## 6. Ahmed Taha — https://ahmedtaha.me
- Oversized-name hero over a B&W portrait with a horizontal pan as you scroll, then "My computer" opens a 3D desk (loading "Opening the desk…"): retro CRT monitor ("TAHA / MULTISYNC 17"), lamp, books, plant, mug. "Enter computer" sits you at a working retro OS ("TAHA DESK", teal desktop, live clock 21:30 Cairo, taskbar, "Sound ready" toggle).
- Opening TalosOps from the desktop opens a real app window: Product tour / Try it / Details tabs, 32 categorized screenshots with search, prev/next navigation, an Arabic UI screenshot.
- Flaws: nothing in the desktop flow failed; one misclick briefly flipped the site to Arabic (the عربي switcher sits next to "My computer"), switching back to EN worked instantly.
- Verdict: the most ambitious concept and it actually works, a portfolio you genuinely sit down at and use.
