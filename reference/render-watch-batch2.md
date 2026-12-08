# Render watch — batch 2 (2026-12-07, live browser)

Watched 5 sites render in a live browser, scrolling and using the interactions each site invites. Files f1-f6 in the browser task outputs (browser-task:d155f911-53b6-592a-bc71-6f495d6b9f9b).

## 1. AhmedCoder — https://ahmedcoder.vercel.app
- Large cyan wireframe torus rotates continuously in the hero over a starfield and perspective grid, behind a huge outlined "FULL-STACK" headline. Scrolling flies the camera into and through the torus, then a wireframe particle sphere becomes the fixed background. Skill cards, proficiency bars (95/90/85/80%) and 10 project cards all render.
- Feel: smooth and dramatic, the scroll fly-through is the best moment.
- Broken: scroll-triggered fades leave text nearly invisible mid-scroll ("DISCOVERY" heading washed out to a faint ghost); a long stretch at the bottom is just empty starfield/sphere with no visible content (contact section exists in the page but was not seen in the bottom screenshots); one project title clipped by its badge ("…xt-Generation Solutions").
- Verdict: the 3D scene genuinely renders and runs smoothly, but its fade animations fight readability.

## 2. Al-Moatasem Awwad — https://almotasembellahawwad.vercel.app
- Slow intro reveal (first load only a maroon disc on beige; full giant-typography hero with portrait-in-disc after ~8s), live Cairo clock in the nav reading 21:25 (matching real time), drifting type.
- NEXUS Earth observatory (nexus-earth-sand.vercel.app/live) fully works: night-lights 3D Earth auto-rotates, dragging rotated the view from Europe/Africa to Asia/Australia, live event stream (real quakes minutes old), USGS/NASA/GDACS connected, Pulse 48/100, 93 events, time-explorer histogram.
- Windows XP system (windows-xp-portfolio-ivory.vercel.app) fully works: "PRESS TO POWER ON" to a typed BIOS boot (Pentium III 733MHz, memory check, "Loading AI Engineer Modules... SUCCESS") to XP welcome screen to a full Bliss-style desktop with icons, green Start button, 09:27 PM in the tray, Clippy-style assistant. About Me window opened and dragged smoothly; Start menu opened with an authentic two-column menu.
- Broken: one tiny 14x14 tray icon failed to load; case-study pages have a slow text reveal where paragraphs sit half-clipped for several seconds after navigation and the page transition briefly overlaps old and new text.
- Verdict: the most fully working site of the five, both showpieces are real, live and responsive.

## 3. Maged Abdulaziz — https://www.magedabdulaziz.com
- Black loader to 100% before hero reveal; slowly drifting purple aurora gradient; interactive design-tool mockup in the hero. Switching to MOTION swapped the preview to a pulsing purple dot with a timeline (Image/Heading/CTA tracks, EXPO OUT easing curve); Play ran the sequence to "COMPLETE" with the playhead sweeping the timeline. Scroll-progress ring (0% to 77%) and a "DESIGN • CODE • MOTION" marquee.
- Showreel autoplays on scroll: frames advanced smoothly from an ASCII scramble to a rotating sphere of TV screens to a fashion ad, with small motion thumbnails floating around the headline.
- Feel: purposeful, the hero literally demonstrates its own motion system.
- Broken: the circular "Watch video" button is covered by the playing video/headline layer and could not be clicked; one 500x350 showreel image failed to load; the showreel artwork reads "BUILT WITH PURRPOSE".
- Verdict: motion feels purposeful rather than decorative, but the showreel's own play button is buried under its video.

## 4. Byrabea — https://www.byrabea.com
- Clean RTL dark-navy hero (portrait, giant "RABEA" watermark). Career section's "3D INTERACTIVE STAGE" panel: tapping station 02 expanded the Korra Energy / Yazaki Safety Officer card and collapsed the Hyatt one; the factories/construction filter reduced the timeline to 3 entries and station shortcuts to 01-03. Hovering the expanded card gives a subtle perspective tilt with a blue glow.
- Feel: calm, responsive, businesslike.
- Broken: nothing failed to render, but the "3D" is really a gentle hover tilt on flat cards; there is no 3D scene or stage.
- Verdict: works exactly as built, but the "3D" is a modest tilt, not a stage.

## 5. Mudhther Yaseen — https://protofolio-beqy.vercel.app/
- Typewriter cycling "Hi, I'm a Full Stack Developer / Backend Developer…" with a blinking cursor, and 12 pure-CSS 3D solids (Cube, Cuboid, Square Pyramid, Tetrahedron, Octahedron, Hexagonal Prism, Cylinder, Cone, Icosahedron, Dodecahedron) with code/ASCII faces and floating code chips.
- Dragging the Cube rotated it in two clear increments and it held its new angle after release (no snap-back). Other shapes stayed put, so rotation is drag-driven only, no auto-rotation.
- Feel: direct, smooth and honest. Nothing broken.
- Verdict: the simplest interaction of the five, and the one that works exactly as promised.
