# 06 — UX and Interaction Specification

## Principles
Identity and destinations are clear immediately. Visitors choose pace and depth. Content works without animation, hover or pointer-specific behavior. Every interaction must be useful, discoverable, work on touch and keyboard, respect reduced motion, and justify its cost; otherwise remove it.

## Navigation
Short labels for Home, About, Journey, Projects, Basketball, and Contact. Each destination represents one part of the same ongoing personal journey. Mobile menu button with expanded state, focus management, Escape to close. Preserve direct URLs, history and active location.

## Projects
Title, summary and status visible without hover. Index and card views, if both exist, stay in sync and are keyboard usable. Clickable cards keep real link semantics. No dead "live demo" buttons; if no demo exists show repo or case-study evidence and label status honestly.

## Journey
The Journey page presents approved material in chronological reading order, with no fixed chapter count. It is the chronological account within the broader journey told across all six pages, not a requirement to repeat every page's content. Interactive selection is allowed only if all text remains reachable and in order.

## Hero
Useful without JavaScript or animation. Photographic background must not reduce text legibility.

## Cursor (optional, from lurais reference)
Decorative only; off on touch devices and under reduced motion; never hides the system cursor on text or controls.

## Motion
Micro 120–220 ms, standard 200–400 ms, larger entrances 400–700 ms (guidelines). No scroll-jacking, autoplay audio or video. Under `prefers-reduced-motion: reduce`: remove parallax and large transforms, keep short state changes, keep content order.

## Mobile
Not a shrunken desktop. Stacked project info, generous touch targets, reduced decoration, no hover-only content, no horizontal scroll.

## States and loading
Visible focus, hover, active, expanded, disabled. Failed images keep layout and have alt text. Critical content renders first; heavy assets are compressed and lazy-loaded.

## Validation scenarios
1. A first-time visitor identifies Hemant and reaches Projects at once.
2. A keyboard user opens and closes navigation and reads project details.
3. A reduced-motion user reads every section.
4. A mobile visitor reaches contact and LinkedIn without hover.
5. A visitor can tell completed from in-progress or planned work.
