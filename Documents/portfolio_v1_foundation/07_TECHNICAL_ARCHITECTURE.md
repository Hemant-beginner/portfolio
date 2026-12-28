# HEMANT Portfolio — V1 Technical Architecture

## 1. Architecture objective

Use a modern, maintainable frontend architecture that supports strong visual design without unnecessary complexity.

The technical foundation must make V2 easier, not harder.

## 2. Recommended stack

### Frontend
Recommended baseline:
- Next.js
- React
- TypeScript

Reasoning:
- mature React ecosystem;
- strong routing;
- good SEO support;
- static/server rendering options;
- suitable for future project detail pages;
- easy component organization.

### Styling
Recommended:
- CSS Modules or a carefully structured global CSS/token system.

A utility framework may be used if it improves speed and consistency, but the visual system should not become dependent on arbitrary utility-class combinations.

### Animation
Recommended baseline:
- CSS transitions/animations first.
- Add a motion library only where interaction complexity justifies it.

### 3D
Potential future technology:
- Three.js / React Three Fiber.

V1 should not depend on 3D unless a specific approved concept requires it.

## 3. Rendering strategy

Prefer static generation/server rendering for portfolio content.

The portfolio is primarily content and presentation, not a real-time application.

## 4. Suggested directory structure

```text
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── projects/
│       └── [slug]/
│           └── page.tsx
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── hero/
│   ├── story/
│   ├── projects/
│   ├── about/
│   ├── contact/
│   └── ui/
├── content/
│   ├── projects/
│   ├── story.ts
│   └── site.ts
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── styles/
│   └── tokens.css
├── lib/
│   ├── metadata.ts
│   └── utils.ts
├── tests/
└── docs/
```

## 5. Content architecture

Do not hard-code every project description directly inside visual components.

Instead, project data should be structured separately from presentation.

Example conceptual object:

```ts
export type Project = {
  slug: string;
  title: string;
  description: string;
  status: 'concept' | 'building' | 'complete' | 'archived';
  featured?: boolean;
  technologies: string[];
  problem?: string;
  role?: string;
  decisions?: string[];
  outcomes?: string[];
  lessons?: string[];
  links?: {
    live?: string;
    repo?: string;
    video?: string;
  };
  images: string[];
};
```

## 6. Component philosophy

Components should represent meaningful UI concepts rather than every `<div>`.

Good:
- `ProjectCard`
- `SectionHeading`
- `SiteHeader`
- `ProjectMedia`
- `StoryTimeline`

Avoid:
- dozens of microscopic components with no independent meaning.

## 7. Design tokens

Centralize:
- colors;
- typography;
- spacing;
- radii;
- shadows;
- transitions;
- layout widths.

This allows V1 visual tuning without hunting through the codebase.

## 8. Asset strategy

Images should be:
- appropriately cropped;
- compressed;
- responsive;
- named semantically;
- stored in a predictable hierarchy.

Example:

```text
public/images/
├── portrait/
├── projects/
│   ├── sikar-places/
│   └── second-brain/
└── textures/
```

## 9. SEO

Implement:
- title;
- description;
- canonical URL when domain is known;
- Open Graph metadata;
- Twitter/X card metadata if appropriate;
- favicon;
- sitemap when deployed;
- robots configuration.

## 10. Accessibility

Target WCAG-aligned fundamentals:
- semantic HTML;
- keyboard navigation;
- visible focus;
- contrast;
- alt text;
- reduced motion;
- accessible labels.

## 11. Performance

Priorities:
1. fast initial HTML/content;
2. optimized hero image;
3. limited JavaScript;
4. deferred noncritical effects;
5. optimized fonts;
6. minimal third-party scripts.

## 12. Security

Even a static portfolio should:
- avoid exposing secrets;
- avoid embedding API keys client-side;
- validate any future form inputs server-side;
- minimize third-party dependencies.

## 13. Analytics

Analytics are optional in V1.

If added, prefer privacy-conscious measurement and track only information useful for improving the site.

## 14. Deployment

Recommended future flow:

`Git repository → CI/build → hosting provider → production domain`

Exact provider can be chosen after implementation constraints are known.

## 15. Testing strategy

Before V1 launch:
- type checking;
- linting;
- production build;
- responsive browser testing;
- keyboard test;
- reduced-motion test;
- link test;
- image loading test;
- basic performance audit;
- metadata inspection.

## 16. Architecture principle

The code should be boring underneath and interesting on top.

Visitors should experience creativity. Developers should find structure.
