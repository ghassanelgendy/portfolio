# Redesign ghassan.online from the reference research

You are redesigning my portfolio site ghassan.online. The research is in ~/portfolio/reference/. Read it first, in this order:

1. ranked-report.md, the full plan and what to steal
2. deep-arabic.md, Arabic models and copy rules
3. deep-top10.md and deep-top11-30.md, the best sites inspected
4. render-watch-batch1.md, render-watch-batch2.md, render-watch-batch3.md, what the motion actually looks like when watched rendering in a live browser. Trust these over the text-fetch notes when they disagree.

## Goal

A professional bilingual (EN/AR) portfolio that converts visitors into clients, not a list of skills. It must prove I can ship real systems.

## Design decisions (already made, follow them)

- Keep my terminal identity, but make it a place: a terminal where each command opens a case study, or rooms for Cloud, Automation, AI, ERP.
- Hero: one live interactive proof that actually animates. Best model: Abanoub Essam's API widget, GET /v1/me typing itself in, 200 OK with real milliseconds. Alternative: a real WhatsApp order flowing through n8n into ERPNext, animated step by step. Do NOT copy Islam Abdelkarim's checkout trace as-is: watched live, it is a static picture, not an animation.
- Four flagship case studies only: Servixa ERP, lifeOS, aws-cu.tech, Hermes / WhatsApp AI agent. Each one: Problem, Built, Stack, Result, live link, real screenshot.
- A receipt strip with real verified numbers only.
- Services by outcome, a process section, FAQ, and one free first step.
- Real EN/AR switcher with an /ar route. Arabic first, Egyptian colloquial for shop owners, formal MSA for company buyers. State price, deposit, and delivery in Arabic. Do not mix انت and حضرتك in one section.

## Rules learned from watching 16 sites render (do not repeat their mistakes)

- No count-up counters that start at 0. If a number animates, the real number must be in the HTML.
- No loading-screen hero, no intro gate, no audio gate.
- No placeholder text anywhere: no "Add URL", no "[your.email]", no "[Editable Date Range]", no PENDING metrics, no dev banners.
- No fake 3D: a hover tilt is not a 3D stage, do not label it one.
- No scroll fades that wash text out mid-scroll. No pinned scroll sequence so long the work section is hard to reach.
- No invented numbers, testimonials, or claims. If you cannot verify a number from the case study material, leave it out.
- Real screenshots or clean title cards only, never AI-generated photos.
- No em dashes anywhere in the copy. Use commas or short sentences.
- Arabic text in Cairo font.

## Deliverable

Build the draft in ~/portfolio/redesign/ as a static site (HTML/CSS/JS, no framework unless it earns its place). Do not touch or deploy the live ghassan.online. Use my real projects and links from the case study material in the reference folder. If a screenshot or link is missing, note it in a TODO list instead of faking it.

## Verification

Open the draft in a browser, watch it render, scroll through it, click every interactive element, and fix anything broken, blank, or placeholder before you report back. Report what you built, what you verified by watching, and the TODO list of missing real assets.
