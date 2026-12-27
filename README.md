# Portfolio 2026 - professional site

The conventional professional portfolio for Hemant. Built with React 19, TypeScript, Vite, React Router and plain CSS tokens. No 3D is loaded here: the cinematic layer is a separate future build.

## Run locally

```powershell
cd "C:\Users\HP\Documents\Work\Coding\Projects\Ongoing\Portfolio\Website 2026"
npm install
npm run dev
```

Vite prints the local address (usually `http://localhost:5173`). To check the production build:

```powershell
npm run build
npm run preview
```

## What is here

- Routes: Home, About, Skills, Projects, project detail (`/projects/:slug`), Education, Contact and a 404.
- Project data in `src/data/projects.ts`, with statuses written in words (Completed, In progress, Concept).
- Design tokens in `src/styles/tokens.css`; the palette is provisional because the final visual direction is still open.
- Mobile-first layout, semantic HTML, skip link, visible focus, one `h1` per page and per-route titles and descriptions.
- No analytics, no accounts, no external fonts or requests.

## What is not here yet

- The cinematic 3D experience (WebGL, chapters, character, narration).
- A real contact email: the Contact page shows a clearly marked placeholder.
- A custom domain, sitemap or canonical URLs, which need the final public URL.
- Deployment: nothing is published. The owner hold is in effect.

## Content rules

Only approved public facts are shown: Class 12 76.4% (top 5 subjects), JEE Main 90th percentile without formal coaching, SAT 1340 (760 Math, 580 Reading & Writing). Family details are private and never appear. Source code is not published. Project landing pages are public; external links are listed only when a real URL is known.
