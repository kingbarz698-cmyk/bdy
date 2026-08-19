Skill Orchestration Rules

This project uses three design systems:

Project-specific DESIGN.md
UI/UX Pro Max
Impeccable

They have different responsibilities.

Authority Hierarchy

When conflicts occur, use this priority:

Level 1 — Project Requirements

AGENTS.md

Defines:

project requirements
technical constraints
content rules
architecture rules
security rules

These are mandatory.

Level 2 — Project Visual Identity

docs/DESIGN.md

Defines:

colors
typography
visual language
layout direction
photography
motion direction
component personality
anti-AI-slop rules

This is the highest authority for the visual identity of the Bebe website.

Do not replace the Bebe visual identity with a generic design system.

Level 3 — Visual References

docs/GAMBAR REFERENSI/

Use reference images as visual evidence.

Analyze:

composition
hierarchy
spacing
image treatment
interaction concepts
visual rhythm

Do not copy another website.

Level 4 — UI/UX Pro Max

Use UI/UX Pro Max to improve:

UX decisions
component structure
design-system consistency
responsive behavior
accessibility
interaction states
component states
visual hierarchy
spacing systems
UI quality

UI/UX Pro Max must respect docs/DESIGN.md.

It must not replace the project's visual identity.

Relevant skills:

ui-ux-pro-max
design
design-system
ui-styling
brand

Do not unnecessarily invoke unrelated skills such as slides or banner-design.

Level 5 — Impeccable

Use Impeccable as a design quality and review layer.

Use it to evaluate:

hierarchy
typography
spacing
responsiveness
accessibility
visual consistency
motion
usability
AI-slop patterns

Impeccable should critique the implementation against the project design direction.

It should not replace the Bebe design system.

Conflict Resolution

If UI/UX Pro Max suggests something that conflicts with docs/DESIGN.md:

Follow docs/DESIGN.md.

If Impeccable suggests a visual direction that conflicts with docs/DESIGN.md:

Follow docs/DESIGN.md.

If a reference image conflicts with the explicit design system:

Follow docs/DESIGN.md.

If a design decision improves usability without changing the visual identity:

Prefer the improved UX.

Workflow

Before implementation:

Read AGENTS.md.
Read docs/PROMPT.md.
Read docs/DESIGN.md.
Read docs/CONTENT.md.
Read docs/ARCHITECTURE.md.
Inspect docs/GAMBAR REFERENSI/.
Read relevant UI/UX Pro Max skill files.
Read Impeccable SKILL.md.
Inspect the current codebase.
Create an implementation plan.
During Implementation

Build the static structure first.

Then:

typography
spacing
layout
responsive behavior
components
interaction
animation
CMS
accessibility
performance

Do not begin with animation.

Design Review

After implementing each major section:

Compare against DESIGN.md.
Compare against reference images.
Use UI/UX Pro Max for UX/component quality.
Use Impeccable for visual critique.
Fix concrete problems.
Avoid unnecessary redesign.
Anti-Slop Rule

Never add visual elements simply because they are common in AI-generated interfaces.

Examples:

glass cards
gradients
floating blobs
random decorative shapes
excessive rounded corners
emoji
generic hearts
sparkles
excessive shadows
fake 3D objects
excessive animations

Every visual element must have a reason.

Final Principle

The website should look intentionally designed for one person.

The design system provides identity.

UI/UX Pro Max provides UX discipline.

Impeccable provides quality control.

None of them should override the personal identity defined by docs/DESIGN.md.