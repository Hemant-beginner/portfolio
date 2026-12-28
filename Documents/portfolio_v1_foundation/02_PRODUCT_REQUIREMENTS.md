# HEMANT Portfolio — V1 Product Requirements

## 1. Requirement status legend

- **MUST** — required for V1 launch
- **SHOULD** — important if practical within V1
- **COULD** — useful but not required
- **WON'T** — intentionally excluded from V1

## 2. Functional requirements

### PR-001 — Landing identity
**Priority:** MUST

The first viewport must clearly communicate:
- HEMANT as the identity;
- computer science / building context;
- a concise positioning statement;
- a visual anchor, likely the user's portrait or another approved personal visual.

### PR-002 — Navigation
**Priority:** MUST

Navigation must provide access to the primary sections without overwhelming the user.

Minimum:
- Home
- Story/About
- Projects
- Contact

A single-page V1 may use anchored navigation rather than multiple routes.

### PR-003 — Story section
**Priority:** MUST

The portfolio must explain the progression from early computer exposure to current building.

The story must not read like a chronological autobiography. It should emphasize turning points and changes in how Hemant thinks/builds.

### PR-004 — Project showcase
**Priority:** MUST

Projects must have structured entries containing, where applicable:
- title
- one-line description
- problem/context
- role/ownership
- technology
- notable decisions
- current status
- demo/repository link
- visual evidence
- lessons learned

### PR-005 — Project prioritization
**Priority:** MUST

V1 should showcase a small number of strong projects rather than a long list of weak entries.

Target: 3–5 meaningful projects.

### PR-006 — Building philosophy
**Priority:** SHOULD

Include a compact section describing how Hemant approaches learning and building.

Possible themes:
- learn by making;
- investigate before copying;
- iterate;
- finish useful things;
- reflect on what failed.

### PR-007 — About
**Priority:** MUST

Provide concise human context without repeating the entire story section.

### PR-008 — Contact
**Priority:** MUST

Provide a clear contact mechanism or set of contact links.

### PR-009 — External links
**Priority:** SHOULD

Support links to relevant public profiles/repositories where they genuinely strengthen credibility.

### PR-010 — Responsive layout
**Priority:** MUST

The complete experience must function on:
- mobile portrait;
- tablet;
- laptop;
- large desktop.

### PR-011 — Reduced motion
**Priority:** MUST

Respect `prefers-reduced-motion` and provide a usable low-motion experience.

### PR-012 — Keyboard navigation
**Priority:** MUST

Interactive controls must be reachable and understandable by keyboard.

### PR-013 — Semantic structure
**Priority:** MUST

Use appropriate semantic HTML landmarks and heading hierarchy.

## 3. Visual requirements

### VR-001 — Light-first visual language
**Priority:** MUST

The primary visual system should use light surfaces and calm colors.

### VR-002 — Avoid generic developer-template styling
**Priority:** MUST

Do not default to:
- black background + neon gradient;
- giant code-window hero;
- excessive glassmorphism;
- random floating blobs;
- meaningless terminal text.

### VR-003 — Editorial composition
**Priority:** SHOULD

Use typography, whitespace, asymmetric composition, imagery, and carefully controlled grid systems to create personality.

### VR-004 — 3D as narrative support
**Priority:** COULD

If 3D is used, it must communicate spatial progression or an idea. It should not be added simply because a portfolio can render a 3D object.

## 4. Content requirements

### CR-001 — Authenticity
**Priority:** MUST

Every achievement, role, project, metric, and timeline statement must be factually defensible.

### CR-002 — Project evidence
**Priority:** MUST

A project should have at least one tangible artifact: screenshot, live demo, repository, video, design, or other evidence.

### CR-003 — Copy quality
**Priority:** MUST

Copy should sound mature and natural. Avoid school-essay phrasing and generic AI-generated language.

### CR-004 — Scannability
**Priority:** MUST

Long-form text must be broken into useful chunks, headings, captions, and visual anchors.

## 5. Performance requirements

### PERF-001
Initial page should remain lightweight and avoid loading expensive assets before they are needed.

### PERF-002
Images must use modern optimized formats where supported.

### PERF-003
Animations must not block interaction or create long main-thread tasks.

### PERF-004
Third-party scripts must be justified.

## 6. SEO/share requirements

### SEO-001
Unique page title.

### SEO-002
Meta description.

### SEO-003
Open Graph/social preview metadata.

### SEO-004
Favicon/site icon.

### SEO-005
Meaningful semantic headings.

## 7. V1 exclusions

- CMS
- database-backed portfolio content
- user login
- comments
- analytics that require invasive tracking
- complex search
- multi-language support unless required later
- elaborate 3D scene editor
- unnecessary dependencies

## 8. Acceptance principle

A requirement is not complete because it exists in code. It is complete when it works, looks intentional, remains usable on mobile, and survives basic accessibility and performance checks.
