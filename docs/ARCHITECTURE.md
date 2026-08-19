# ARCHITECTURE.md

# Bebe Birthday Experience — Technical Architecture

Source of truth for the technical architecture.

Read together with: `AGENTS.md`, `docs/PROMPT.md`, `docs/INSTRUCTION.md`, `docs/DESIGN.md`, `docs/CONTENT.md`, and `docs/GAMBAR REFERENSI/`.

If any technical decision here conflicts with `AGENTS.md` or `docs/DESIGN.md`, the higher-authority file wins.

---

# 01 — Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS**
- **Google Fonts** via `next/font`: Instrument Serif, Manrope, DM Mono
- **Firebase**: Authentication, Firestore, Storage — for CMS/admin only
- **No** heavy animation or state-management libraries

Public experience is server-rendered and static-first. Firebase powers the admin/CMS; the public site reads published content (with a local placeholder fallback when Firebase is not configured).

---

# 02 — Repository Structure

```text
/
├── app/
│   ├── layout.tsx              # Root layout: fonts, tokens, base styles, metadata
│   ├── globals.css             # Design tokens + base CSS (single source of truth)
│   ├── page.tsx                # Public birthday experience
│   └── admin/
│       ├── layout.tsx          # Admin shell + client-side auth guard
│       ├── page.tsx            # Dashboard
│       ├── login/page.tsx      # Login (Username + Password → Firebase Auth)
│       ├── memories/page.tsx   # CMS: 8-month story
│       ├── gallery/page.tsx    # CMS: photo gallery
│       ├── things/page.tsx     # CMS: 20 Things About Bebe
│       ├── little-things/page.tsx  # CMS: little things
│       ├── video/page.tsx      # CMS: video
│       ├── letter/page.tsx     # CMS: personal letter
│       └── settings/page.tsx   # CMS: hero, intro, final message, settings
├── components/
│   ├── ui/                     # Base primitives (Button, Input, Icon, …)
│   ├── sections/               # Public experience sections
│   ├── admin/                  # Admin-specific components
│   └── interaction/            # StickySection, StackingCards, HorizontalScroll,
│                               # Parallax, TextReveal (reusable)
├── hooks/                      # useReducedMotion, useStickyStages, and later useInView, useHorizontalScroll, useParallax
├── lib/
│   ├── firebase.ts             # Firebase client init (env-guarded, lazy)
│   ├── content.ts              # Public data access layer (read-only + fallback)
│   ├── cms.ts                  # Admin CRUD data access layer
│   └── auth.ts                 # Firebase Auth helpers (admin)
├── types/
│   └── content.ts              # Content types shared by public + CMS
├── public/
│   └── images/                 # Real photos or placeholders
└── .env.local                  # Firebase config (never committed)
```

Do not create one giant page component. Keep layout, content, components, sections, animation, hooks, and data access separated.

---

# 03 — Design Tokens

Defined once in `app/globals.css`. Values are taken **exactly** from `docs/DESIGN.md`. Components must reference tokens via CSS variables or the Tailwind theme mapping; never hardcode hex in components.

## Color

| Token | Value | Usage |
| --- | --- | --- |
| `--color-navy` | `#102A43` | Typography, primary surfaces |
| `--color-blue` | `#2F5D8C` | Identity color, controlled surfaces |
| `--color-blue-soft` | `#DCEAF5` | Soft blue support surfaces |
| `--color-cream` | `#F7F3EC` | Background |
| `--color-paper` | `#FCFAF6` | Card / elevated background |
| `--color-white` | `#FFFFFF` | Contrast surface |
| `--color-ink` | `#17212B` | Secondary text on light |
| `--color-muted` | `#69737D` | Muted text |
| `--color-gold` | `#B99A62` | Restrained accent (numbers, details only) |

Gold stays an accent. Blue stays identity, never a full-screen gradient.

## Typography

| Role | Font | Desktop | Mobile |
| --- | --- | --- | --- |
| Hero display | Instrument Serif | 72–120px | 52–72px |
| Section display | Instrument Serif | 48–80px | 42–56px |
| Large statement | Instrument Serif | 40–64px | 32–44px |
| Body | Manrope | 16–20px | 16–18px |
| Small body | Manrope | 14–16px | — |
| Metadata | DM Mono | 11–13px | 11–12px |

Never make display type unreadable on mobile.

### Semantic type utilities

Implemented as `type-*` utilities in `app/globals.css`, fluid via `clamp()`.

| Utility | Role | Family | Mobile → Desktop |
| --- | --- | --- | --- |
| `type-display` | Hero display | Instrument Serif | 52 → 104px |
| `type-heading` | Section display | Instrument Serif | 42 → 80px |
| `type-statement` | Large statement | Instrument Serif | 32 → 64px |
| `type-body` | Body | Manrope | 16 → 20px |
| `type-body-sm` | Small body | Manrope | 14 → 16px |
| `type-meta` | Metadata / dates / numbers | DM Mono | 11 → 13px |
| `type-label` | Editorial label (uppercase, 0.1em tracking) | DM Mono | 11 → 12px |

No text gradients, no text shadows, no decorative effects.

## Spacing scale

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 120 · 160 · 200`

Storytelling sections use generous vertical spacing. Avoid dense layouts.

## Radius

| Token | Value |
| --- | --- |
| `--radius-sm` | `6px` |
| `--radius-md` | `10px` |
| `--radius-lg` | `16px` |

Large rounded cards are rare. Photography may use 0/4/8/12px.

## Border & Shadow

| Token | Value | Usage |
| --- | --- | --- |
| `--color-rule` | `rgba(16, 42, 67, 0.14)` | Editorial border color (`border border-rule`) |
| `--shadow-soft` | `0 12px 30px rgba(16, 42, 67, 0.08)` | Sparingly |

No neon/colored/glow shadows. No neumorphism.

## Grid

Desktop: 12 columns, max-width 1440px, side padding 48–80px, gap 20–32px. Tablet: 8 columns, padding 32px. Mobile: 4 columns, padding 20px. Large empty areas are intentional.

## Layout tokens & primitives

Layout tokens defined in `@theme` in `app/globals.css`:

| Token | Value | Utility |
| --- | --- | --- |
| `--spacing-gutter` | `1.25rem` (20px) | `px-gutter` |
| `--spacing-gutter-md` | `2rem` (32px) | `md:px-gutter-md` |
| `--spacing-gutter-lg` | `clamp(3rem, 5vw, 5rem)` (48–80px) | `lg:px-gutter-lg` |
| `--spacing-section-y` | `clamp(6rem, 12vw, 12.5rem)` (96–200px) | `py-section-y` |
| `--container-page` | `90rem` (1440px) | `max-w-page` |
| `--container-text` | `65ch` | `max-w-text` |

Grid column gaps use the spacing scale: `gap-5` (20px) → `md:gap-6` (24px) → `lg:gap-8` (32px), matching the DESIGN.md 20–32px range.

Layout primitives (`components/ui/`):

- `Container.tsx` — max-width 1440 + responsive gutters.
- `Section.tsx` — semantic `<section>` with generous vertical rhythm (`py-section-y`); optional `container` / `padding` props.
- `Grid.tsx` — 4 / 8 / 12 responsive columns.
- `Split.tsx` — editorial media/content split with a one-column offset (controlled asymmetry); `reverse`, `align` props.

Images use Tailwind `aspect-*` utilities with `next/image` (fill / reserved space) to prevent layout shift. Implemented: sticky 8-month story (`components/interaction/StickySection.tsx` + `hooks/useStickyStages.ts` + `hooks/useReducedMotion.ts`). Not implemented yet: gallery, stacking cards, parallax, text reveal, CMS, Firebase.

---

# 04 — Content Model

All content is typed in `types/content.ts`. The public site reads content; the admin site CRUDs it.

## Firestore collections

### `settings` (singleton doc `public`)

| Field | Type | Purpose |
| --- | --- | --- |
| `recipientName` | string | "Bebe" |
| `age` | number | 20 |
| `anniversary` | string | "01 January" |
| `heroMeta` | string | e.g. "01.01 / 2026" |
| `heroLine` | string | "20 looks good on you." |
| `intro` | string | Introduction text |
| `letter` | string | Personal letter (markdown/paragraphs) |
| `letterClosing` | string | Closing line |
| `finalMessage` | string | Final birthday message |
| `videoUrl` | string | Video URL |
| `videoPoster` | string | Poster image URL |
| `updatedAt` | timestamp | |

### `memories` (8-month story)

| Field | Type | Purpose |
| --- | --- | --- |
| `order` | number | 1–8 |
| `title` | string | e.g. "The Beginning" |
| `date` | string | `[DATE]` |
| `photoUrl` | string | Photo URL |
| `story` | string | Short personal story |
| `published` | boolean | |
| `updatedAt` | timestamp | |

### `gallery` (horizontal memories)

| Field | Type | Purpose |
| --- | --- | --- |
| `order` | number | |
| `photoUrl` | string | |
| `caption` | string | |
| `date` | string | |
| `location` | string | optional |
| `memory` | string | optional |
| `published` | boolean | |
| `updatedAt` | timestamp | |

### `things` (20 Things About Bebe)

| Field | Type | Purpose |
| --- | --- | --- |
| `order` | number | 1–20 |
| `keyword` | string | e.g. "BLUE" |
| `observation` | string | Short observation |
| `published` | boolean | |
| `updatedAt` | timestamp | |

### `littleThings` (Little Things I Remember)

| Field | Type | Purpose |
| --- | --- | --- |
| `order` | number | |
| `text` | string | |
| `published` | boolean | |
| `updatedAt` | timestamp | |

### `video`

| Field | Type | Purpose |
| --- | --- | --- |
| `url` | string | |
| `poster` | string | |
| `caption` | string | |
| `updatedAt` | timestamp | |

Only `published: true` docs are served to the public.

---

# 05 — Data Access Layer

- **`lib/content.ts`** — public, read-only. Server-side fetch of Firestore published content. When Firebase is not configured (missing env), it returns bundled placeholder data built from `docs/CONTENT.md` so the experience is fully buildable without a backend.
- **`lib/cms.ts`** — admin-only CRUD. Every write goes through Firestore with rules enforcing admin UID.
- **`lib/firebase.ts`** — lazy client initialization. Guards on env presence to avoid crashing in placeholder mode.
- **`lib/auth.ts`** — auth helpers: `signIn`, `signOut`, `onAuthStateChange`, `getAdminUid`.

---

# 06 — Admin Authentication (exact approach)

The admin UI is **Username + Password**.

- **No custom plaintext username/password system.**
- The **username** typed in the UI maps internally to the configured Firebase admin identity (an email address). Mapping is stored in env or the `settings` admin identity field — never in source.
- The **password** is always handled by **Firebase Authentication** via `signInWithEmailAndPassword(email, password)`. Firebase owns verification, hashing, and session.
- Never store passwords in Firestore. Never hardcode credentials. Never expose credentials to the client.

Flow:

1. Admin opens `/admin`, is redirected to `/admin/login` if unauthenticated.
2. Admin enters username + password.
3. Client resolves username → email via the configured mapping.
4. Client calls `signInWithEmailAndPassword(email, password)`.
5. On success, Firebase persists the session; client redirects to `/admin`.
6. Firestore/Storage rules authorize writes by the admin UID.

The Firebase client SDK config (public keys) is the only config present client-side — this is expected and safe; it is not a credential.

---

# 07 — Admin Route Protection

- `/admin` is protected by a **reliable Firebase Auth client-side guard** (a component wrapping admin pages) that reads auth state and redirects to `/admin/login` when unauthenticated.
- **Next.js middleware is not used to enforce Firebase client authentication** — middleware cannot read client-side Firebase auth state. If middleware is added later, document exactly what it can protect (e.g., redirect when a session cookie is missing) and what it cannot (Firebase session validity).
- **No Firebase Admin session-cookie architecture** is introduced. It is not necessary for a single-admin private site.

---

# 08 — Firebase Configuration

- Config lives in `.env.local` via `NEXT_PUBLIC_*` variables (client SDK public config).
- Admin identity: admin email/UID configured in env (server-side) and mirrored into Firestore Security Rules.
- No Firebase Admin SDK in the public bundle.
- `.env.local` is git-ignored; never commit secrets.

Environment variables:

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
ADMIN_EMAIL
ADMIN_UID
```

---

# 09 — Firestore Security Rules (summary)

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null && request.auth.uid == <ADMIN_UID>;
    }
    match /settings/{doc}       { allow read: if true; allow write: if isAdmin(); }
    match /memories/{doc}       { allow read: if true; allow write: if isAdmin(); }
    match /gallery/{doc}        { allow read: if true; allow write: if isAdmin(); }
    match /things/{doc}         { allow read: if true; allow write: if isAdmin(); }
    match /littleThings/{doc}   { allow read: if true; allow write: if isAdmin(); }
    match /video/{doc}          { allow read: if true; allow write: if isAdmin(); }
  }
}
```

Rules live in `firestore.rules` at the repo root. Public read is limited to published content at the application layer (rules enforce auth on writes; unpublished filtering is enforced in `lib/content.ts`).

**Storage Security Rules (summary):** read public for published media, write only for the authenticated admin UID.

---

# 10 — Public Experience

Section order follows the storytelling arc in `docs/DESIGN.md` §27 and `docs/PROMPT.md`:

QR ENTRY → OPENING → HERO → INTRODUCTION → 8-MONTH STORY → HORIZONTAL MEMORY GALLERY → THINGS THAT FEEL LIKE BEBE → 20 THINGS ABOUT BEBE → VIDEO → LITTLE THINGS I REMEMBER → PERSONAL LETTER → FINAL BIRTHDAY REVEAL → FOOTER

**Sections are created only when they have a meaningful storytelling or UX purpose.** The number of sections is not a fixed target.

All missing personal content remains as `[CONTENT NEEDED]`-style placeholders.

---

# 11 — Interaction Architecture

All motion uses CSS + IntersectionObserver + `position: sticky` + `transform`/`opacity` + native scroll behavior. `requestAnimationFrame` only when necessary. **No heavy animation libraries.** Respect `prefers-reduced-motion`.

| Pattern | Implementation | Constraint |
| --- | --- | --- |
| Sticky Section (8-month story) | `position: sticky` pinned stage, content swaps on scroll | Never traps the user; controllable scroll |
| Stacking Cards (20 Things) | Cards stack with `transform` offsets | Variation between cards; no 20 identical cards |
| Horizontal Scroll (memories) | Mobile: CSS `overflow-x` + `scroll-snap`, native touch. Desktop: natural horizontal interaction; optional wheel-to-horizontal **only if it does not interfere with normal page scrolling** | **Never hijack the vertical mouse-wheel.** User must never feel trapped |
| Parallax | `transform: translateY` via rAF, 10–40px | Hero / important images / final reveal only; disabled under reduced motion |
| Text Reveal | IntersectionObserver + opacity/translateY, 500–800ms | Major headings, emotional statements, final reveal only |

---

# 12 — Performance

- Target: Lighthouse Performance 90+, LCP under 2.5s.
- Images: AVIF/WebP, responsive `srcset`, lazy loading below the fold, reserved space to avoid CLS.
- JavaScript: minimal; no unnecessary dependencies; no animation library for a single effect.
- Video: accessible controls, lazy, poster image.

---

# 13 — Accessibility

Semantic HTML, keyboard navigation, visible focus states, alt text for meaningful images, sufficient color contrast, `prefers-reduced-motion` support, accessible labels for buttons, accessible video controls.

---

# 14 — Environment & Repo Rules

- `.env.local` ignored by git.
- No credentials in source code.
- No admin content exposed to public users.
- Git is used for the repository; commit only when explicitly requested.

---

# 15 — Anti-Overengineering

No heavy animation libraries. No state-management libraries. No Firebase Admin session cookies. No CMS/auth features beyond what is specified. No new design system outside `docs/DESIGN.md`. Use the simplest solution that is sufficient.
