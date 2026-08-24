
---

# `INSTRUCTION.md`

Nah, ini yang menjadi **aturan kerja agent khusus project ini**.

```md
# INSTRUCTION.md

# Bebe Birthday Experience — Implementation Instructions

## 01 — Read Before Doing Anything

Before modifying the project, read:

1. `AGENTS.md`
2. `docs/PROMPT.md`
3. `docs/INSTRUCTION.md`
4. `docs/DESIGN.md`
5. `docs/CONTENT.md`
6. `docs/ARCHITECTURE.md`
7. `docs/GAMBAR REFERENSI/`
8. `.agents/skills/impeccable/SKILL.md`
9. relevant UI/UX Pro Max skill files

Do not start implementation before reading these files.

---

# 02 — Source of Truth

Priority:

1. AGENTS.md
2. INSTRUCTION.md
3. DESIGN.md
4. CONTENT.md
5. ARCHITECTURE.md
6. GAMBAR REFERENSI
7. UI/UX Pro Max
8. Impeccable recommendations

If two sources conflict, follow the higher priority.

---

# 03 — Project Principle

The website must feel handmade and personal.

It must not look like:

- an AI-generated landing page
- a birthday template
- a SaaS website
- a generic portfolio
- a wedding template
- a generic romantic website

The goal is:

A digital experience that feels specifically created for Bebe.

---

# 04 — Never Invent Content

Never invent:

- memories
- dates
- personal conversations
- inside jokes
- personal quotes
- relationship events
- feelings
- personal characteristics

If content is missing:

Use:

[CONTENT NEEDED]

Do not fill the gap with AI-generated romantic writing.

---

# 05 — Mobile First

Implement mobile first.

Primary viewport:

390px

Also test:

360px
412px

Then:

768px
1024px
1440px

Do not design desktop first and shrink it down.

---

# 06 — Interaction System

The website uses five primary interaction patterns.

## Sticky Section

Use for:

8-month relationship story.

---

## Stacking Cards

Use for:

20 Things About Bebe.

---

## Horizontal Scroll

Use for:

Photo memories.

---

## Parallax

Use selectively for:

Hero photography.

Important photographs.

Final reveal.

Do not use parallax everywhere.

---

## Text Reveal

Use for:

Major headings.

Important emotional statements.

Final reveal.

Do not animate every text element.

---

# 07 — Motion

Motion should feel:

smooth
cinematic
quiet
intentional

Avoid:

bounce
excessive rotation
excessive zoom
scroll hijacking
random movement
constant floating elements

Respect:

`prefers-reduced-motion`.

---

# 08 — Images

Use real images provided by the creator.

Do not create fake personal photos.

Do not use generic stock couples.

Optimize images.

Preferred:

WebP
AVIF

Use responsive image sizes.

Lazy load images that are outside the initial viewport.

---

# 09 — Typography

Typography must follow `DESIGN.md`.

Do not introduce fonts randomly.

Typography hierarchy is more important than decorative effects.

Do not use:

- excessive uppercase
- giant text everywhere
- text gradients
- unnecessary outlines
- decorative fonts for body text

---

# 10 — Color

Use only the project color tokens.

Do not randomly introduce:

purple
neon pink
neon blue
rainbow gradients

Blue is the main personal reference.

Cream and restrained accent colors should support it.

---

# 11 — Components

Build reusable components.

Do not create one enormous page component.

Prefer:

```text
Section
├── SectionHeader
├── Media
├── Content
└── Animation