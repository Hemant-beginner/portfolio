# 07 — Technical Architecture

No implementation is confirmed to exist. Earlier discussions mention a React + TypeScript + Vite starter and a GitHub repository, but the repository identity and current contents have not been verified. Inspect the repository before deciding whether to reuse or replace code.

## Stack (Decided in Hemant's master prompt)
React, TypeScript, Vite, Tailwind CSS, React Router, component-based, typed content and configuration files. This replaces the earlier Next.js recommendation.

## Hosting
Free hosting first. Cloudflare Pages is the initial target (from the supplied master prompt). Earlier notes mention samrish.in in the project context; ownership, current status, and whether it is the portfolio domain remain unverified.

## Boundary for any coding agent
Implement the approved design and behavior defined by this foundation document set. Preserve existing working code. Keep the six-page V1 scope and approved stack; resolve material changes through the decision log.

## Suggested structure
```text
src/
  components/ (layout, navigation, hero, projects, journey, ui)
  pages/ (Home, About, Journey, Projects, Basketball, Contact)
  content/ (projects, journey, site config, typed)
  styles/ (tokens)
public/ (images, icons, fonts)
```

## Data model
Typed Project, JourneyChapter, ExperienceEntry and ExternalLink records, kept apart from components. Include status and an evidence or approval flag. Keep private editorial notes and secrets out of the public bundle.

## Motion and libraries
CSS first. Libraries discussed as options only, none installed: GSAP + ScrollTrigger, Lenis, React Bits, Animata, Magic UI, Three.js / React Three Fiber (not needed for V1). Add one only for a specific approved effect.

## Recommended agent skills
The seven reviewed core recommendations and the dedicated SEO addition are listed in 00_README.md. The SEO recommendation is `seo-technical-audit` from datacas/seo-agent-toolkit. It covers crawlability and indexability, robots, canonicals, sitemaps, redirects, rendering, and Core Web Vitals delivery. Treat all skills as recommendations only; installation, compatibility, licensing, and evaluation in this repository are not established.

## Performance, SEO, privacy
SEO: render crawlable page content with clean stable URLs, one accurate title and description per page, semantic heading hierarchy, canonical URLs, Open Graph metadata, and an XML sitemap and robots.txt suited to the deployed site. Add structured data only when it accurately describes the person or content. Keep pages useful if JavaScript fails. Use responsive images with dimensions, lazy-load below the fold, and keep assets lightweight. React Router routes need Cloudflare Pages fallback handling so direct URLs resolve. Analytics off by default. Publish contact details only after confirmation. SEO setup does not guarantee indexing, traffic, rankings, or rich results.

## Testing before launch
Type check, lint, production build, responsive and keyboard checks, reduced-motion, link and image checks, performance audit, metadata inspection.

## Open
Repository state, portfolio domain, and deployment workflow. Route model is multi-page (decided). Theme switching: both modes via CSS variables / Tailwind dark variant, with a persisted choice and no flash on load.
