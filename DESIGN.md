# DESIGN.md — Twilight Sapphire & Museum Paper System

## Themes & Color Tokens
### Dark Theme (`html.dark` — Midnight Twilight)
- `--bg-primary`: `#0b101b` (canvas background)
- `--bg-secondary`: `#101726` (subtle section wells)
- `--bg-surface`: `#141d30` (elevated surface)
- `--bg-elevated`: `#1b273e`
- `--text-primary`: `#f3f6fc` (starlight alabaster)
- `--text-secondary`: `#b4c0d4` (cool slate prose)
- `--text-muted`: `#8b9bb4` (WCAG AA compliant on `#0b101b` and `#141d30`)
- `--accent-amber`: `#f5b041` (warm golden amber)
- `--accent-sage`: `#5cc8d7` (twilight cerulean)

### Light Theme (`:root` — Museum Paper)
- `--bg-primary`: `#f6f3ed` (warm paper)
- `--bg-secondary`: `#ece7dd`
- `--bg-surface`: `#fbf9f5`
- `--bg-elevated`: `#ffffff`
- `--text-primary`: `#1c1b18` (soft charcoal ink)
- `--text-secondary`: `#4e4a42`
- `--text-muted`: `#5e594f` (WCAG AA compliant on `#f6f3ed` and `#fbf9f5`)
- `--accent-amber`: `#a87338` (warm ochre)
- `--accent-sage`: `#3f6f63` (deep sage teal)

## Typography Scale
- **Display Sans (`--font-heading`):** `Archivo` (700–800, tight tracking `-0.035em`, `text-wrap: balance`)
- **Display Serif Accent (`--font-serif`):** `Instrument Serif` (italic emphasis paired selectively)
- **Editorial Prose (`--font-editorial`):** `Newsreader` (18px–22px, `1.56`–`1.65` line height, `max-width: 65ch`)
- **UI Body Sans (`--font-body`):** `Instrument Sans` (`16px` base, `text-wrap: pretty`)
- **Technical Monospace (`--font-mono`):** `JetBrains Mono` (strictly `>= 12px` / `text-xs` on interactive controls & metadata)

## Component Guardrails
- No nested bordered cards: separate inner details using tonal background shifts or hairline dividers rather than stacking borders inside borders.
- No functional text below `12px` (`text-xs`).
- Continuous heading levels (`h1` -> `h2` -> `h3` -> `h4`) on every route.
- Lazy-load heavy 3D/physics modules (`Lanyard`) so initial landing JS stays fast.
