 Bebe Birthday Experience — Design System
01. Design Direction
Core Concept
A premium digital birthday experience designed specifically for Bebe.
The website should feel like a private digital scrapbook combined with an editorial fashion/lifestyle website.
The visual language is:

Elegant
Personal
Warm
Playful
Editorial
Contemporary
Slightly luxurious
Emotionally restrained
The website must not feel like:

A generic birthday template
A wedding invitation
A Valentine's Day landing page
An AI-generated romantic website
A developer animation showcase
A children's birthday website
A Pinterest collage overloaded with decorations
The most important design principle:

Personal content should be the visual hero. Animation exists to support the story, not compete with it.
02. Brand Personality
The website represents Bebe through details rather than obvious symbols.

Primary personality
Elegant
Typography, spacing, photography, and composition should communicate luxury without excessive decoration.
Playful
Small interactions and unexpected transitions can introduce personality.
Personal
Photos, memories, inside jokes, dates, and real writing should dominate over generic romantic copy.
Warm
The cream background and photography should prevent the blue palette from feeling corporate.
Mature
The subject is turning 20. Avoid childish birthday aesthetics.
03. Visual Reference
The visual direction should sit between:

Luxury editorial website
Digital scrapbook
Personal photography archive
Contemporary fashion campaign
Premium birthday microsite
Avoid copying any existing website.
The goal is to reproduce the design principles, not an existing visual identity.
04. Color System
The primary color is blue because it is personally associated with Bebe.
Use blue as an identity color, not as a full-screen gradient.

Primary
--color-navy: #102A43;
--color-blue: #2F5D8C;
--color-blue-soft: #DCEAF5;
Neutral
--color-cream: #F7F3EC;
--color-paper: #FCFAF6;
--color-white: #FFFFFF;
--color-ink: #17212B;
--color-muted: #69737D;
Accent
--color-gold: #B99A62;
Gold must remain an accent.
Do not use large gold gradients.

Rules
Do:

Cream backgrounds
Navy typography
Controlled blue surfaces
Small gold details
High contrast photography
Do not:

Use blue-to-purple gradients
Use rainbow gradients
Use neon blue
Use excessive gold
Use glassmorphism
Use translucent floating cards everywhere
05. Typography
Typography is one of the most important parts of the design.
The website should feel editorial rather than like a SaaS dashboard.

Primary Display Font
Use:
Instrument Serif
Purpose:

Hero headlines
Section statements
Emotional statements
Large editorial numbers
Characteristics:

Elegant
Human
Editorial
Slightly romantic without becoming decorative
Primary Sans Font
Use:
Manrope
Purpose:

Navigation
Body text
Buttons
Metadata
Captions
CMS interface
Characteristics:

Clean
Contemporary
Highly readable
Neutral
Optional Accent
Use:
DM Mono
Only for:

Dates
Section numbers
Small metadata
Technical-style labels
Do not use it for paragraphs.

Typography hierarchy
Hero Display
Instrument Serif
Large / 72–120px desktop

Section Display
Instrument Serif
48–80px desktop

Large Statement
Instrument Serif
40–64px desktop

Body
Manrope
16–20px

Small Body
Manrope
14–16px

Metadata
DM Mono
11–13px
Mobile
Never allow display typography to become unreadably large.
Recommended range:

Hero: 52–72px
Section: 42–56px
Statement: 32–44px
Body: 16–18px
Metadata: 11–12px
06. Font Rules
Do not use:

Comic Sans
Handwritten birthday fonts
Script fonts
Excessive serif combinations
Bubble fonts
Decorative Valentine's fonts
The design should communicate emotion through composition and writing, not decorative typography.
07. Grid System
Use a modern editorial grid.
Desktop:

12-column grid
Maximum width: 1440px
Side padding: 48–80px
Column gap: 20–32px
Tablet:

8-column grid
Side padding: 32px
Mobile:

4-column grid
Side padding: 20px
Large empty areas are intentional.
Do not fill every available space.
08. Spacing System
Use a consistent spacing scale.

4
8
12
16
24
32
48
64
80
96
120
160
200
Major storytelling sections should have generous vertical spacing.
Avoid dense layouts.
09. Border Radius
The website should not use excessive rounded cards.
Recommended:

--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;
Photography may use:

0px
4px
8px
12px
Large rounded cards should be rare.
Avoid the typical AI-generated:

rounded-3xl
rounded-[32px]
rounded-full everywhere
10. Shadows
Use shadows sparingly.
Preferred:

box-shadow:
0 12px 30px rgba(16, 42, 67, 0.08);
No floating neumorphic cards.
No giant glow shadows.
No colored neon shadows.
11. Borders
Thin borders are important for the editorial aesthetic.
Use:

border: 1px solid rgba(16, 42, 67, 0.14);
Borders should create structure without becoming visible boxes around everything.
12. Photography Direction
Photography is the primary visual asset.
Do not apply heavy filters.
Preferred:

Natural skin tones
Slightly warm exposure
Consistent contrast
Authentic expressions
Real environments
Imperfect candid moments
Avoid:

AI-generated photos
Overprocessed portraits
Excessive HDR
Fake film grain everywhere
Generic stock photography
Photos should look like memories, not advertisements.
13. Image Composition
Not every image should have the same aspect ratio.
Use intentional variation:

Portrait
Landscape
Square
Full bleed
Small editorial crop
Example:

[ Large portrait ]

       [ small square ]
       
[ wide landscape ]
The gallery should feel curated.
Not like a standard Instagram grid.
14. SVG Direction
Use SVG for:

UI icons
arrows
navigation controls
subtle decorative lines
custom symbols
geometric details
Do not use SVG to create excessive decorative illustrations.
Icons should be:

Thin
Geometric
Consistent
Minimal
Preferred icon style:
1.5px–2px stroke.
Avoid:

Emoji as UI icons
Cartoon icon packs
3D icons
Gradient icons
Random icon styles
15. QR Entry Experience
The QR code is the physical entry point to the website.
The QR card should feel like a small invitation rather than technical signage.
Recommended card:

A LITTLE SOMETHING
FOR BEBE

SCAN TO OPEN

[ QR CODE ]

01.01
Typography should remain understated.
The QR itself should use high contrast and remain fully scannable.
Do not decorate the QR code to the point that scanning reliability decreases.
16. Opening Experience
The opening should be extremely short.
Target:
1–2 seconds of meaningful animation.
Sequence:

01.01

08 MONTHS

FOR BEBE.
Then transition into the hero.
No long loading screen.
No fake loading percentage.
No unnecessary progress bar.
17. Hero Section
The hero should immediately establish the visual identity.
Structure:

small metadata

01.01 / 2026

Bebe.

20 looks good on you.

large photography

small supporting text
The headline should not be surrounded by hearts or decorative stickers.

Hero animation
Use:

Text reveal
Subtle image parallax
Small opacity transition
Do not use:

Massive zoom
Rotating text
3D typography
Particle explosions
18. Sticky Section
Sticky sections are a core interaction pattern.
Primary use:

Our 8 Months
The section remains pinned while content changes through scrolling.
Example:

--------------------------------
8 MONTHS

01
The Beginning

[ IMAGE ]

short personal story
--------------------------------
As the user scrolls:

02
The Next Chapter

[ IMAGE ]

short personal story
The sticky section should feel like turning pages.
Do not make the scrolling interaction difficult to control.
19. Stacking Cards
Primary use:

20 Things About Bebe
Cards should stack naturally.
Each card:

01

BLUE

short observation
Next:

02

BROWNIES

short observation
The cards should use different image/text compositions when appropriate.
Do not create 20 identical cards.
Variation is allowed within the design system.
20. Horizontal Scroll
Primary use:

Our Little Memories
Desktop:
Mouse wheel controls the horizontal movement.
Mobile:
Native horizontal swipe.
The horizontal gallery should contain:

Real photographs
Dates
Short captions
Occasional full-bleed images
Do not force horizontal scrolling on every section.
It should be a special moment.
21. Parallax
Parallax should be subtle.
Use it for:

Hero photography
Large memory images
Final birthday image
Recommended movement:

10–40px
Do not use dramatic movement.
The content must remain readable.
Respect:

prefers-reduced-motion
22. Text Reveal
Text reveal is used for important statements.
Recommended animation:

opacity: 0 → 1
translateY: 20px → 0
Duration:

500–800ms
Use staggered animation only when necessary.
Do not animate every paragraph.
Important text should feel intentional.
23. Animation Principles
Animation hierarchy:

Level 1 — Essential
Page transition
Text reveal
Image reveal
Level 2 — Storytelling
Sticky sections
Stacking cards
Horizontal gallery
Parallax
Level 3 — Decorative
Use very little.
There should never be a situation where every element is moving simultaneously.
24. Motion Timing
Recommended:

Fast interaction: 180–250ms
Normal transition: 400–600ms
Editorial reveal: 600–900ms
Large transition: 900–1200ms
Use easing that feels natural.
Avoid exaggerated bounce effects.
25. Mouse Interaction
Desktop-only subtle interaction is allowed.
Optional:
A very soft blue cursor glow.
It should:

Have low opacity
Be heavily blurred
Follow slowly
Never cover content
Disable on touch devices.
Do not use a large visible mouse trail.
26. Navigation
Navigation should remain minimal.
Desktop:

BEBE
Memories
20 Things
Letter
Mobile:
Minimal menu button.
The navigation should not dominate the experience.
The website is a story, not a documentation site.
27. Content Sections
Recommended sequence:

01 QR ENTRY

02 OPENING

03 HERO

04 INTRODUCTION

05 OUR 8 MONTHS

06 MEMORY HORIZONTAL SCROLL

07 THINGS THAT FEEL LIKE BEBE

08 20 THINGS ABOUT BEBE

09 VIDEO

10 LITTLE THINGS I REMEMBER

11 LETTER

12 FINAL SURPRISE

13 FOOTER
28. Content Philosophy
Avoid generic romantic statements.
Avoid:

You are my everything.
You complete me.
Forever and always.
You are the most beautiful girl in the world.
Unless the wording genuinely belongs to the creator.
Prefer specific observations.
Example:

I still remember how you...
You probably don't realize this, but...
One of my favorite things about you is...
Specificity creates authenticity.
29. Birthday Section
The final section should be visually simple.
Example structure:

20

BEBE

HAPPY BIRTHDAY.

a short personal message

01.01
Large typography.
Large photograph.
Minimal decoration.
This is the final emotional release.
30. Music
Do not autoplay music without user interaction.
Recommended:
A small music control after the user has interacted with the website.
Example:

PLAY SOUND
or a minimal music icon.
Audio should never interfere with the first QR opening experience.
31. Mobile First
The website is primarily designed for mobile because the first interaction is QR scanning.
Priority:

Mobile
↓
Tablet
↓
Desktop
Every animation must have a mobile-safe implementation.
Horizontal scroll must support touch.
Sticky sections must not create unusable viewport heights.
Text must never overflow.
32. Performance
Target:

Lighthouse Performance 90+
LCP under 2.5 seconds
Optimized WebP/AVIF images
Lazy loading below the fold
Responsive image sizes
Minimal JavaScript
No unnecessary animation libraries
Do not sacrifice performance for visual effects.
33. Accessibility
Required:

Semantic HTML
Keyboard navigation
Visible focus states
Alt text for meaningful images
Sufficient color contrast
Reduced motion support
Buttons must have accessible labels
Video must have accessible controls
34. Reduced Motion
When:

@media (prefers-reduced-motion: reduce)
Disable or simplify:

Parallax
Stacking motion
Large transforms
Horizontal scroll animation
Cursor effects
Content must remain fully accessible.
35. CMS Direction
The public website is presentation-first.
The CMS manages content.
Recommended architecture:

Next.js
│
├── Public Birthday Experience
│
├── Admin Authentication
│
└── CMS
    ├── Memories
    ├── Gallery
    ├── 20 Things
    ├── Letter
    ├── Video
    └── Settings
Recommended backend:
Firebase Authentication + Firestore + Firebase Storage
Authentication:

Username
Password
Do not hardcode credentials in frontend source code.
Use Firebase Authentication internally.
36. Admin Design
Admin interface should not look identical to the birthday website.
It should be clean and practical.
Primary functions:

Dashboard
Memories
Gallery
20 Things
Letter
Video
Settings
Logout
Mobile-first.
CRUD operations must be simple.
37. Admin Security
Requirements:

Firebase Authentication
Protected admin routes
Firestore Security Rules
Firebase Storage Security Rules
No plaintext passwords
No credentials in source code
No admin content exposed to public users
38. Responsive Behavior
Desktop can have:

Larger typography
More negative space
More complex image compositions
Full horizontal galleries
Mobile should prioritize:

Vertical storytelling
Readability
Touch interaction
Fast loading
Simple navigation
Never simply shrink the desktop design.
39. Design Anti-Patterns
Absolutely avoid:

Excessive gradients
Glassmorphism
Floating glass cards
Huge border radii
Excessive shadows
Emoji decorations
Heart-shaped UI
Floating hearts
Random sparkles
Confetti throughout the site
AI-generated illustrations
Generic stock photography
Excessive handwritten fonts
Neon colors
3D blobs
Random decorative stars
Excessive cursor effects
Scroll-jacking everywhere
Every element animated
Generic "Happy Birthday My Love" hero
40. Final Design Principle
The website should make the visitor think:

"Someone actually made this for me."
Not:

"This looks like an AI-generated birthday website."
The strongest visual asset is not the animation.
It is the combination of:
real photos + specific memories + personal writing + restrained motion + strong typography.