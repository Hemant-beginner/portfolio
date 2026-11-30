# Hemant Choudhary — Still becoming.

Personal portfolio, engineering showcase, and admissions chronicle for **Hemant Choudhary** (Sikar, Rajasthan — Fall 2027 Computer Science applicant).

Built with **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, **Three.js**, and **Framer Motion**, styled around a dual-theme **Darkroom** aesthetic (`amber` dark mode and `fibre-paper` light mode) with self-hosted typography (`Sofia Sans Extra Condensed` + `Barlow`).

---

## Screenshots

### Home — Stage Hero & Monochrome Plate 01
![Home desktop view](docs/screenshots/home-desktop.png)

### Projects & Systems — Build Index & Live Inspector
![Projects desktop view](docs/screenshots/projects-desktop.png)

### Athletics & Interactive 3D Physical Profile
![Athletics desktop view](docs/screenshots/basketball-desktop.png)

---

## Features & Routes

| Route | Purpose | Highlights |
| --- | --- | --- |
| `/` | **Home** | Center-split `RevealPreloader`, hero entrance + `"Still "` typewriter tagline, monochrome portrait Plate 01, interactive `SystemArchitectureWorkbench`, grained convictions ledger, turning-points contact strip, and ink-reveal Great Wall footer. |
| `/projects` | **Projects & Systems** | Category filters, 4-column **Build Index** (`Build` \| `Summary` \| `Status` \| `Case study`), live architecture topology & TypeScript contract sketches, and monochrome capture/schematic plates for all shipped & active builds. |
| `/projects/:slug` | **Case Studies** | Deep-dive problem statement, architecture decisions, outcome notes, and links to live deployments/releases. |
| `/journey` | **Journey** | Chronological 11-chapter timeline from Rajasthan roots to gap-year rebuilding, filterable by turning points. |
| `/about` | **About** | Background, principles, academic & technical focus areas, and personal context. |
| `/basketball` | **Athletics** | U19 captaincy chronicle paired with **`AthleteDummy3D`** — an interactive Three.js 3D mannequin with live proportional scaling (`Height`, `Weight`, `Wingspan`, `Standing Reach`, `Vertical Jump`), camera presets, zone highlights, and local-only `localStorage` persistence + JSON export. |
| `/contact` | **Contact** | Direct `mailto:`, one-click email copy, GitHub, and LinkedIn channels. |
| `/privacy` | **Privacy Notice** | Plain-language disclosure of zero tracking, self-hosted fonts, Cloudflare Pages hosting, and local-only browser storage keys. |

---

## Featured Projects Inside

- **SAMRISH Client Website (`samrish.in`)** — Commercial Next.js 15, React 19, TypeScript & Tailwind CSS v4 storefront with Nodemailer inquiry flow.
- **Skill Manager (`v0.1.0`)** — Local-first Rust/Tauri capability control plane, CLI, and 19-tool approval-gated MCP server with SHA-256 verified Windows x64 NSIS releases.
- **Second Brain Android (`v0.2.1`)** — Offline-first Kotlin & Jetpack Compose (`Android SDK 35`) memory app with FTS indexing and biometric prompt handling.
- **Orbit Radial Launcher (`v1.2.6`)** — Electron + TypeScript Windows radial launcher with Win32 launch/game-detection tests.
- **Agent Control (`v0.4.3`)** — Tauri v2 + Rust desktop control plane for autonomous agent orchestration.
- **Scan To Modern UI (`v0.4.0`)** — Electron + React + `pdf-lib` Windows scanning workspace and native bridge for the HP LaserJet M1005 MFP.
- **Sikar City Portal** & **Planned Builds** (*Meet India Journeys Redesign*, *Pulse Floating Notch*, *LifeOS*).

---

## Tech Stack

- **Core:** React 19, TypeScript, React Router DOM v7, Vite 8
- **Styling & Fonts:** Tailwind CSS v4 (`@tailwindcss/vite`), OKLCH dual-theme tokens, self-hosted `@fontsource/sofia-sans-extra-condensed` & `@fontsource/barlow`
- **Motion & 3D:** Framer Motion (`RevealPreloader`, `RevealSection`, `TypingLoopText`), Three.js (`OrbitControls` in `AthleteDummy3D`)
- **Tooling & Deployment:** Bun, Oxlint, Cloudflare Pages (`public/_redirects`, `public/_headers`)

---

## Security & Privacy Highlights

- **Zero external font CDN calls:** Fonts are bundled locally via Fontsource (no IP/User-Agent leakage to third-party font hosts).
- **Zero cookies & zero analytics:** Functional `localStorage` keys (`hemant-theme`, `hemant-athlete-physical-profile-v1`) stay strictly in the visitor's browser.
- **Strict HTTP headers ([`public/_headers`](public/_headers)):** Configured for Cloudflare Pages with `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and a strict `Content-Security-Policy` backed by an externalized theme bootstrap ([`public/theme-init.js`](public/theme-init.js)).

---

## Getting Started

```bash
# Install dependencies
bun install

# Start local development server
bun run dev

# Type-check and build for production
bun run build

# Run linter
bun run lint
```

---

## Repository Structure

```text
├── docs/screenshots/          # README preview captures
├── public/
│   ├── _headers               # Cloudflare Pages security & CSP headers
│   ├── _redirects             # SPA routing fallback
│   ├── theme-init.js          # Zero-flash externalized theme bootstrap
│   └── captures/              # Live project screenshots
└── src/
    ├── components/
    │   ├── layout/            # Header (floating pill nav), Layout, RevealFooter
    │   └── ui/                # AthleteDummy3D, RevealPreloader, SystemArchitectureWorkbench, ProjectVisualPlate
    ├── content/               # Typed biographical, project, journey & athletics data
    ├── context/               # Dark/light ThemeContext
    └── pages/                 # Home, Projects, ProjectDetail, Journey, About, Basketball, Contact, Privacy
```
