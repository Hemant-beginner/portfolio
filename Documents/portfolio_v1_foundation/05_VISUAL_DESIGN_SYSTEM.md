# HEMANT Portfolio — V1 Visual Design System

## 1. Visual thesis

The portfolio should feel like a meeting point between an editorial magazine, a thoughtful studio notebook, and a modern software product.

Desired qualities:
- light
- spacious
- calm
- tactile
- intelligent
- human
- precise

The design should communicate confidence through restraint.

## 2. Color direction

### Primary background
Warm or neutral light surface rather than stark clinical white.

### Secondary surfaces
Use subtle tonal differences for cards, sections, or panels.

### Text
High-contrast dark neutral rather than pure black everywhere.

### Accent
One controlled accent family. The exact palette should be selected after testing against the user's previously shortlisted visual references.

### Rule
Do not introduce five unrelated accent colors simply to make the site look colorful.

## 3. Typography

Typography should create hierarchy without requiring decorative graphics.

Recommended structure:
- Display type: distinctive but readable
- Body type: highly legible sans-serif or humanist sans-serif
- Utility type: compact sans-serif or mono where genuinely useful

Use no more than 2–3 font families.

## 4. Type scale

Initial design tokens should be responsive rather than fixed.

Suggested conceptual scale:

- Display XL: 64–96 px desktop
- Display L: 48–72 px
- H1: 40–56 px
- H2: 32–44 px
- H3: 24–32 px
- Body L: 18–21 px
- Body: 16–18 px
- Small: 13–15 px
- Micro: 11–13 px

These are starting points, not final values.

## 5. Spacing system

Use a consistent spacing token system.

Suggested base unit: 4 or 8 px.

Example:
`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 96 / 128`

Large whitespace should be intentional rather than accidental.

## 6. Layout

Use a strong max-width container and a responsive grid.

Desktop concept:
- wide content frame;
- editorial columns;
- occasional full-bleed visual;
- asymmetry where it improves storytelling.

Mobile concept:
- single-column reading flow;
- carefully cropped imagery;
- reduced decorative complexity.

## 7. Image treatment

The user's portrait is a major visual asset and should be treated as editorial photography rather than a profile-picture circle.

Possible treatments:
- tall portrait crop;
- framed image;
- image integrated into a composition;
- controlled background interaction.

Avoid:
- generic circular avatar;
- excessive filters;
- low-resolution hero image.

## 8. Cards

Cards should not all look identical.

Featured project:
- large visual;
- stronger typography;
- more context.

Supporting project:
- compact visual;
- short explanation;
- clear action.

## 9. Borders and surfaces

Use borders sparingly.

Potential treatments:
- hairline borders;
- subtle surface contrast;
- soft radius where appropriate.

Avoid excessive floating-card UI.

## 10. Buttons

Primary button:
- visually clear;
- compact;
- strong contrast;
- obvious hover/focus state.

Secondary button:
- quieter;
- useful for lower-priority navigation.

Buttons should feel like controls, not decorative pills everywhere.

## 11. Motion principles

Motion should explain:
- hierarchy;
- direction;
- spatial relationships;
- state changes.

Good motion:
- gentle entrance;
- project image transition;
- section progression;
- hover feedback.

Bad motion:
- perpetual floating objects;
- cursor-following everywhere;
- text that is difficult to read while animating;
- slow page transitions that delay content.

## 12. 3D policy

3D is allowed only if it improves narrative comprehension.

Potential V1 use:
- subtle spatial object;
- timeline/development metaphor;
- interactive artifact related to a project.

Do not make the visitor download a small video game's worth of assets just to see the homepage.

## 13. Visual rhythm

A useful rhythm is:

**dense information → whitespace → visual → reflection → dense information → whitespace**

This prevents the page from becoming a continuous wall of cards.

## 14. Accessibility

Minimum requirements:
- readable contrast;
- visible focus states;
- meaningful alt text;
- text remains readable at zoom;
- no information conveyed only through color;
- reduced-motion support.

## 15. Responsive breakpoints

Do not design for a specific device model.

Use content-driven breakpoints approximately around:
- small mobile;
- large mobile/small tablet;
- tablet/laptop;
- desktop;
- large desktop.

Exact breakpoint values should be chosen during implementation based on layout behavior.
