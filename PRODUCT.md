# PRODUCT.md — Hemant Choudhary Portfolio

## Product Identity
- **Owner:** Hemant Choudhary ("Still becoming.")
- **Location:** Sikar, Rajasthan, India (`UTC+5:30`)
- **Primary Goals:** Dual-purpose personal website for **Fall 2027 international Computer Science admissions** and technical/engineering mentorship & client collaborations.
- **Core Rule:** Evidence over adjectives—every project, timeline chapter, and athletic record maps directly to verified history with zero inflated metrics.

## Audience & Surfaces
1. **University Admissions Readers & Faculty (`/`, `/about`, `/journey`, `/basketball`):** Need clear narrative arc, honest reflection on setbacks (72.6% Class 12 Boards, Gap Year rebuilding), and verifiable leadership (U19 Basketball Captaincy, Sikar City Portal).
2. **Engineers, Founders & Clients (`/projects`, `/projects/:slug`, `/contact`):** Evaluate real shipped deliverables (`samrish.in`), architectural trade-offs, code discipline, and direct contact channels.

## Surface Mode
- **Primary Mode (`/` Intro & Story):** *Experience / Editorial* — let typography, studio portrait, and authentic personal voice lead without corporate filler.
- **Secondary Mode (`/projects`, `/projects/:slug`, `/journey`):** *Read / Technical Archive* — scannable structure, balanced reading measure (`<= 65ch`), clear heading hierarchy, and inspectable system trade-offs.

## Technical Constraints
- React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router (Cloudflare Pages SPA fallback).
- Zero-flash dark/light theme hydration via inline `<head>` script in `index.html`.
- Respect `prefers-reduced-motion`, WCAG 2.1 AA contrast (`>= 4.5:1` body, `>= 3:1` large display), and minimum `12px` functional UI typography.
