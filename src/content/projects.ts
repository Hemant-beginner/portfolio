import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'samrish-client-site',
    slug: 'samrish-client-site',
    title: 'SAMRISH Client Website',
    oneLiner: 'Live client website developed and deployed for a Jaipur sound healing studio.',
    category: 'Client Work',
    status: 'completed',
    period: 'Gap Year (2025 to 2026)',
    problem:
      'The client needed a fast, dependable commercial storefront to present sessions, philosophy, FAQs, and booking inquiries cleanly across mobile networks.',
    context:
      'Completed as paid client work during the gap year, marking the transition from personal experiments to real-world software delivery.',
    role: 'Frontend Development & Deployment',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Motion', 'Nodemailer'],
    keyDecisions: [
      'Built on Next.js 15 and React 19 with Tailwind CSS v4 for crisp typography and responsive speed.',
      'Integrated Nodemailer booking/contact flows and structured mobile-first layouts for regional traffic.',
    ],
    resultsAndLearnings:
      'Successfully deployed and live at samrish.in. Represented my first earned income from software development, validating that independent technical learning could produce real commercial value.',
    liveUrl: 'https://samrish.in',
    hasDetailPage: true,
    featured: true,
  },
  {
    id: 'skill-manager',
    slug: 'skill-manager',
    title: 'Skill Manager (v0.1.0)',
    oneLiner: 'Local-first Rust/Tauri control plane and 19-tool MCP server for agent capabilities.',
    category: 'Systems & Tools',
    status: 'completed',
    period: '2026 to 2027',
    problem:
      'Managing agent skills, MCP servers, tools, and workflows across multiple IDEs and sessions lacked unified discovery, permission policies, and approval-gated installs.',
    context:
      'Engineered as a desktop application, CLI, and 19-tool MCP server with user, project, and temporary session permission policies plus verified Windows x64 NSIS releases.',
    role: 'Systems Architect & Rust/Tauri Engineer',
    technologies: ['Rust', 'Tauri', 'TypeScript', 'MCP Server', 'Windows NSIS', 'CLI'],
    keyDecisions: [
      'Enforced approval-gated capability mutations across a 19-tool MCP server.',
      'Implemented commit-pinned GitHub discovery, category comparison, and SHA-256 verified Windows x64 NSIS installer builds.',
    ],
    resultsAndLearnings:
      'Shipped v0.1.0 Windows x64 installer with reproducible release verification and unified policy enforcement across desktop UI, CLI, and MCP.',
    liveUrl: 'https://github.com/Hemant-beginner/skill-manager/releases/tag/v0.1.0',
    hasDetailPage: true,
    featured: true,
  },
  {
    id: 'second-brain',
    slug: 'second-brain',
    title: 'Second Brain Android (v0.2.1)',
    oneLiner: 'Local-first Kotlin/Jetpack Compose memory app with FTS indexing and biometric lock.',
    category: 'Systems & Tools',
    status: 'completed',
    period: '2026 to 2027',
    problem:
      'Personal notes and memories needed private, offline-first full-text search, clear confidence boundaries, and reliable biometric authentication on Android.',
    context:
      'Built natively for Android (compileSdk 35, minSdk 26) with Kotlin, Jetpack Compose, KSP, FTS indexing, in-app device diagnostics, and a swappable disabled-by-default provider adapter.',
    role: 'Android & Systems Developer',
    technologies: ['Kotlin', 'Jetpack Compose', 'Android SDK 35', 'KSP', 'FTS Search', 'Biometric Auth'],
    keyDecisions: [
      'Resolved biometric prompt crashes by separating biometric-with-Cancel from device-credential flows.',
      'Added a swappable cloud-provider adapter returning structured four-part answers with evidence IDs and explicit limitations.',
    ],
    resultsAndLearnings:
      'Passed lintDebug (0 errors), unit tests, and Compose UI test compilation with v0.2.1 APK releases and in-app storage/biometric diagnostics.',
    hasDetailPage: true,
    featured: true,
  },
  {
    id: 'orbit-launcher',
    slug: 'orbit-launcher',
    title: 'Orbit Radial Launcher (v1.2.6)',
    oneLiner: 'Windows radial launcher built with Electron, TypeScript, and Win32 process integration.',
    category: 'Systems & Tools',
    status: 'completed',
    period: '2026 to 2027',
    problem:
      'Switching quickly between apps, scripts, and games on Windows required a fast keyboard/cursor-centered radial launcher without heavy desktop shell bloat.',
    context:
      'Developed with Electron, React/TypeScript, Vite, custom asset generation scripts, radial windowing verification, and Win32 launch & game-detection automated test suites.',
    role: 'Desktop Systems Developer',
    technologies: ['Electron', 'TypeScript', 'Vite', 'Win32 APIs', 'Node Test Runner', 'NSIS / AppX'],
    keyDecisions: [
      'Built dedicated Win32 launch, game-detection, and persistence-shape automated test suites.',
      'Verified radial window geometry and packaged reproducible Windows NSIS and AppX builds.',
    ],
    resultsAndLearnings:
      'Reached v1.2.6 with automated runtime verification and native Windows packaging.',
    hasDetailPage: true,
    featured: true,
  },
  {
    id: 'agent-control-ui',
    slug: 'agent-control-ui',
    title: 'Agent Control (v0.4.3)',
    oneLiner: 'Tauri v2 + Rust desktop control plane for autonomous agent orchestration and review.',
    category: 'Systems & Tools',
    status: 'in-progress',
    period: '2026 to 2027',
    problem:
      'Managing asynchronous coding agents requires structured monitoring, interruptible execution, Rust-backed safety boundaries, and non-blocking log streaming.',
    context:
      'Active desktop engineering workspace built with Tauri v2, Rust, React, and TypeScript, paired with MSVC signing pipelines, Rust cargo tests, and a companion web showcase.',
    role: 'Architect & Full-Stack Desktop Engineer',
    technologies: ['Tauri v2', 'Rust', 'React', 'TypeScript', 'Agent Orchestration', 'Cargo Test'],
    keyDecisions: [
      'Separated Rust backend execution state from reactive React/TypeScript UI controls.',
      'Integrated automated Rust target tests and Windows binary signing scripts into the release workflow.',
    ],
    resultsAndLearnings:
      'Actively iterating at v0.4.3, sharpening real-time worker state visibility and safe execution boundaries.',
    liveUrl: 'https://github.com/Hemant-beginner/agent-control/releases/tag/v0.4.3',
    repoUrl: 'https://github.com/Hemant-beginner/agent-control',
    hasDetailPage: true,
    featured: true,
  },
  {
    id: 'scan-to-ui',
    slug: 'scan-to-ui',
    title: 'Scan To Modern UI (v0.4.0)',
    oneLiner: 'Windows scanning workspace and native scanner bridge for the HP LaserJet M1005 MFP.',
    category: 'Systems & Tools',
    status: 'completed',
    period: '2026 to 2027',
    problem:
      'Legacy HP LaserJet M1005 scanner utilities felt dated and lacked direct multi-page PDF assembly in a clean modern workspace.',
    context:
      'Built an Electron + React/TypeScript desktop app coupled with a native scanner-bridge build pipeline and pdf-lib document export.',
    role: 'Desktop & Hardware-Bridge Developer',
    technologies: ['Electron', 'React', 'TypeScript', 'pdf-lib', 'Scanner Bridge', 'Vite'],
    keyDecisions: [
      'Decoupled the native Windows scanner bridge from the React/TypeScript UI for clean IPC and portable packaging.',
      'Added in-app multi-page PDF composition using pdf-lib.',
    ],
    resultsAndLearnings:
      'Shipped v0.4.0 portable Windows build, turning legacy hardware into a fast, daily-usable document workflow.',
    hasDetailPage: true,
    featured: false,
  },
  {
    id: 'sikar-city-guide',
    slug: 'sikar-city-guide',
    title: 'Sikar City Portal',
    oneLiner: 'Civic web portal for exploring landmarks, history, and spots across Sikar.',
    category: 'Team Leadership',
    status: 'completed',
    period: 'Class 9',
    problem:
      'Local information, maps, and landmarks in Sikar were scattered and difficult for students and visitors to discover in one place.',
    context:
      'My first substantial team project. Acted as team lead and coordinator, working alongside two classmates and a junior developer under mentor review.',
    role: 'Team Lead & Project Manager',
    technologies: ['HTML', 'CSS', 'JavaScript', 'VS Code', 'Domain & Web Hosting'],
    keyDecisions: [
      'Coordinated task distribution between layout designers and JavaScript logic writers.',
      'Handled last-minute deployment failures on release day to bring the site online.',
    ],
    resultsAndLearnings:
      'The site remained live for approximately one year. Taught me that shipping software is about communication, deadlines, and overcoming deployment hurdles under pressure.',
    hasDetailPage: true,
    featured: true,
  },
  {
    id: 'portfolio-v1',
    slug: 'portfolio-v1',
    title: 'Personal Portfolio ("Still becoming")',
    oneLiner: 'Multi-page personal portfolio built on evidence, accessibility, and zero inflated metrics.',
    category: 'Full-Stack Web',
    status: 'completed',
    period: '2026 to 2027',
    problem:
      'Needed an authentic digital presence for international university admissions and technical opportunities without generic AI clichés or fake stats.',
    context:
      'Constructed strictly around verified biographical documents, multi-page routing, interactive 3D/system workbenches, and dual-theme accessibility.',
    role: 'Design & Engineering Lead',
    technologies: ['React', 'TypeScript', 'Three.js', 'Vite', 'Tailwind CSS v4', 'React Router'],
    keyDecisions: [
      'Implemented genuine multi-page routing with Cloudflare Pages SPA fallback.',
      'Engineered persistent Darkroom amber/fibre-paper themes with zero-flash inline bootstrap and WCAG AA contrast.',
      'Excluded unverified claims or vanity counters in favor of honest evidence.',
    ],
    resultsAndLearnings:
      'Accessible, responsive personal platform serving admissions readers and technical mentors.',
    repoUrl: 'https://github.com/Hemant-beginner',
    hasDetailPage: true,
    featured: true,
  },
  {
    id: 'meet-india-journeys',
    slug: 'meet-india-journeys',
    title: 'Meet India Journeys Redesign',
    oneLiner: 'Planned 3D monument tourism landing page with walking avatar and enquiry-first booking.',
    category: 'Client Work',
    status: 'concept',
    period: 'Planned (2026 to 2027)',
    problem:
      'Traditional tourism sites hide curated experiences behind cluttered checkout funnels instead of an immersive visual arrival and direct enquiry flow.',
    context:
      'Build pack prepared with 38 architecture/content documents, 5 OpenCode skills, and an initial build prompt; awaiting final monument selection and tour schedule.',
    role: 'Design & 3D Web Architect',
    technologies: ['React', 'TypeScript', 'Three.js', '3D Avatar', 'Tailwind CSS'],
    keyDecisions: [
      'Designed an enquiry-first "Book now" flow instead of premature payment gateways.',
      'Structured monument scenes around scroll/avatar triggers with modular tour packages.',
    ],
    resultsAndLearnings:
      'Build pack ready; next milestone is finalizing monument assets and tour scope.',
    hasDetailPage: false,
    featured: false,
  },
  {
    id: 'pulse-notch',
    slug: 'pulse-notch',
    title: 'Pulse (Floating Notch)',
    oneLiner: 'Planned Rust & Tauri v2 desktop notch utility with drag-and-drop stash and local AI blocks.',
    category: 'Systems & Tools',
    status: 'concept',
    period: 'Planned (2026 to 2027)',
    problem:
      'Moving text, images, links, and files between apps on Windows interrupts focus without a transient, keyboard-triggered shelf.',
    context:
      'Execution plan PDF and master prompt prepared around Rust, React, TypeScript, and Tauri v2 with timed auto-clear drop zones and opt-in local-first AI blocks.',
    role: 'Systems & SDK Architect',
    technologies: ['Rust', 'Tauri v2', 'React', 'TypeScript', 'Local AI', 'Block SDK'],
    keyDecisions: [
      'Local AI first with API fallback, running only when the user explicitly attaches an AI block.',
      'Timed auto-clearing drop zone with customizable visual & code-SDK extensibility.',
    ],
    resultsAndLearnings:
      'Architecture and decisions locked; implementation queued after SAT prep.',
    hasDetailPage: false,
    featured: false,
  },
  {
    id: 'lifeos-planner',
    slug: 'lifeos-planner',
    title: 'LifeOS',
    oneLiner: 'Planned Android & web life planner built to curb distractions and structure daily habits.',
    category: 'Full-Stack Web',
    status: 'concept',
    period: 'Planned (2026 to 2027)',
    problem:
      'Generic to-do lists fail when distracting apps remain one tap away during deep study and training blocks.',
    context:
      'Entered solo in the Google Startup Buildathon with PRD v0.2 completed; planning next iteration across Android app-blocking and web sync.',
    role: 'Product & Full-Stack Builder',
    technologies: ['Android', 'React', 'TypeScript', 'Habit Systems', 'App Blocking'],
    keyDecisions: [
      'Focused on distraction-blocking workflows over passive task checkboxes.',
    ],
    resultsAndLearnings:
      'PRD v0.2 complete; awaiting next build sprint decision.',
    hasDetailPage: false,
    featured: false,
  },
];
