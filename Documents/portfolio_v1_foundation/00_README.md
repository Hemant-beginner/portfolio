# HEMANT Portfolio — Version 1 Foundation

## Document purpose
This folder is the documentation foundation for Version 1 of Hemant's personal CS portfolio.

The goal is to create a coherent, mature, builder-focused portfolio before implementation begins. These documents are the source of truth for V1 unless a later decision explicitly supersedes them.

## V1 principle
V1 is the first complete and deployable portfolio, not the final portfolio. It should establish the visual language, narrative, architecture, content model, and technical foundation that later versions can expand without requiring a full rebuild.

## Current identity
- Name: HEMANT
- Primary identity: independent CS builder / aspiring computer scientist
- Primary audience: college admissions readers, technical peers, mentors, internship/research opportunities, and future collaborators
- Secondary audience: general visitors interested in projects and the story behind them
- Primary objective: communicate curiosity, progression, capability, and authentic building experience
- Visual direction: light, calm, editorial, refined, technological without looking like a generic developer template
- Interaction direction: purposeful storytelling; 3D may support spatial storytelling but should never exist merely as decoration

## V1 documents
1. `01_PROJECT_CHARTER.md` — why the portfolio exists and what success means
2. `02_PRODUCT_REQUIREMENTS.md` — functional and non-functional requirements
3. `03_INFORMATION_ARCHITECTURE.md` — page/section hierarchy and navigation
4. `04_CONTENT_SPECIFICATION.md` — content model, copy requirements, and evidence rules
5. `05_VISUAL_DESIGN_SYSTEM.md` — typography, color, spacing, imagery, layout, and visual rules
6. `06_UX_INTERACTION_SPEC.md` — interaction principles, motion, responsive behavior, accessibility
7. `07_TECHNICAL_ARCHITECTURE.md` — recommended stack, project structure, components, data, performance, SEO
8. `08_BUILD_ROADMAP.md` — implementation phases, acceptance criteria, and definition of done
9. `09_DECISION_LOG.md` — decisions, assumptions, open questions, and change control

## Source-of-truth hierarchy
When documents conflict, use this order:
1. Latest explicit project decision in `09_DECISION_LOG.md`
2. Product requirements
3. Information architecture and content specification
4. Visual and UX specifications
5. Technical implementation details

## Change policy
Do not silently change a foundational decision. Record significant changes in `09_DECISION_LOG.md` with:
- date
- decision
- reason
- impact
- affected documents

## V1 out of scope
Unless explicitly added later, V1 does not attempt to include:
- a CMS
- a complex admin dashboard
- user accounts
- a blog platform
- unnecessary authentication
- excessive WebGL/3D effects
- dozens of projects with thin descriptions
- artificial testimonials
- fabricated achievements or metrics
- animations that reduce usability or performance

## Working philosophy
Build the simplest strong version first. Then improve it with evidence from real use.
