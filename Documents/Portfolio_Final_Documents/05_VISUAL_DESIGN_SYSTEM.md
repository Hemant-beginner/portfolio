# 05 — Visual Design System

## Foundation
The portfolio foundation documents collectively guide visual and functional design. This specification is the visual design reference and should be read with the charter, requirements, information architecture, content specification, UX specification, technical architecture, roadmap, and decision log. The documents themselves are the design foundation; Stitch is not an authority for V1. Page-specific expression must still support one coherent personal journey.

## Intent
Light, calm, editorial, refined, and technological without resembling a generic developer template. Every visual choice should support clarity, identity, or evidence.

## Themes
Provide both light and dark modes with a visible toggle. They share layout, typography, spacing, and components; color tokens change between modes. Choose the default during implementation and record it. Both modes must meet contrast requirements.

- Light mode: warm paper or off-white canvas, near-black ink text, restrained neutrals, and one muted accent.
- Dark mode: deep charcoal or near-black background, off-white text, and one restrained accent.
- Avoid heavy gradients, glass effects, glow, and dark-first assumptions.

## Typography
Pair an editorial display face with readable body text. Use monospaced type sparingly for labels, dates, or metadata. Font choices and licensing remain open. Use fluid sizes and comfortable line lengths; limit the number of families.

## Layout and components
Use a consistent editorial grid, whitespace, alignment, hierarchy, and thin dividers. Use rounded project surfaces only where they support imagery and hierarchy. Avoid interchangeable card grids. Links and buttons need clear labels, focus and active states, and adequate hit areas.

## Imagery and motif
Begin with typography and authentic project imagery. Use real artifacts and approved photographs; do not use stock that implies false history. Track source, permission, caption, and alt text. A subtle visual thread across Journey material is optional; it must not obscure chronology or create a heavy 3D experience.

## Motion and responsiveness
Use purposeful, restrained motion. Keep content available without animation, provide reduced-motion behavior, and avoid scroll hijacking. Design mobile intentionally with readable type, simple navigation, direct links, and no hover-only information.

## Accessibility
Target WCAG 2.2 AA. Check contrast, focus, zoom and reflow, alt text, semantic hierarchy, and reduced motion. Color cannot be the sole carrier of meaning.

## Starting points and open decisions
Starting type sizes: display 48–96 px, H1 40–56, H2 32–44, H3 24–32, body 16–18, small 13–15. Use responsive sizing rather than fixed values. A 4- or 8-pixel spacing base is a starting point, not a locked token set. Exact color tokens, fonts and licensing, grid, spacing, default theme, and card treatment remain to be set during implementation and checked against the other foundation documents.
