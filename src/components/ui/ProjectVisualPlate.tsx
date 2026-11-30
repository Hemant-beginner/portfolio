import React from 'react';

interface ProjectVisualPlateProps {
  slug: string;
  title: string;
}

interface ImagePlateConfig {
  src: string;
  alt: string;
  captionLeft: string;
  captionRight: string;
  secondarySrc?: string;
  secondaryAlt?: string;
  secondaryCaption?: string;
}

const IMAGE_PLATES: Record<string, ImagePlateConfig> = {
  'samrish-client-site': {
    src: '/captures/samrish-desktop.png',
    alt: 'Live production capture of samrish.in desktop landing page',
    captionLeft: 'Plate 01 · Live production site at samrish.in',
    captionRight: 'Next.js 15, React 19 & Tailwind CSS v4',
    secondarySrc: '/captures/samrish-phone.png',
    secondaryAlt: 'Live mobile viewport capture of samrish.in',
    secondaryCaption: '390px mobile production',
  },
  'skill-manager': {
    src: '/captures/skill-manager-ui.png',
    alt: 'Skill Manager desktop control plane interface capture',
    captionLeft: 'Plate 02 · Skill Manager v0.1.0 desktop control plane',
    captionRight: 'Rust, Tauri & 19-tool MCP Server',
  },
  'second-brain': {
    src: '/captures/second-brain-og.png',
    alt: 'Second Brain Android app visual identity and overview plate',
    captionLeft: 'Plate 03 · Second Brain Android (v0.2.1)',
    captionRight: 'Kotlin, Jetpack Compose & FTS Search',
  },
  'agent-control-ui': {
    src: '/captures/agent-control-office.png',
    alt: 'Agent Control desktop office interface capture',
    captionLeft: 'Plate 04 · Agent Control v0.4.3 office runtime',
    captionRight: 'Tauri v2, Rust & React',
  },
  'portfolio-v1': {
    src: '/captures/portfolio-home.png',
    alt: 'Live Darkroom portfolio capture',
    captionLeft: 'Plate 05 · Personal Portfolio ("Still becoming")',
    captionRight: 'React, TypeScript, Three.js & Darkroom UI',
  },
};

interface SchematicPlateConfig {
  plateLabel: string;
  subtitle: string;
  specs: { code: string; label: string; detail: string }[];
  footerRight: string;
}

const SCHEMATIC_PLATES: Record<string, SchematicPlateConfig> = {
  'orbit-launcher': {
    plateLabel: 'Plate 06 · Radial Windowing & Win32 Launcher',
    subtitle: 'Cursor-centered radial slice geometry verified for Windows 11.',
    specs: [
      { code: '01', label: 'Radial Geometry', detail: 'verify-radial-windowing.mjs angle & bounds check' },
      { code: '02', label: 'Win32 Launch', detail: 'Automated win32-launch & game-detection test suite' },
      { code: '03', label: 'Persistence', detail: 'Normalized slice configuration & asset generator' },
      { code: '04', label: 'Distribution', detail: 'Packaged Windows NSIS & AppX builds (v1.2.6)' },
    ],
    footerRight: 'Electron, TypeScript & Vite',
  },
  'scan-to-ui': {
    plateLabel: 'Plate 07 · HP LaserJet M1005 Scanner Workspace',
    subtitle: 'Modern Windows scanning pipeline decoupled from legacy TWAIN/WIA dialogs.',
    specs: [
      { code: '01', label: 'Hardware Target', detail: 'HP LaserJet M1005 MFP local scanner bridge' },
      { code: '02', label: 'Desktop IPC', detail: 'Electron preload bridge between UI and native scanner' },
      { code: '03', label: 'PDF Assembly', detail: 'In-app multi-page document composition via pdf-lib' },
      { code: '04', label: 'Release', detail: 'Windows portable executable build (v0.4.0)' },
    ],
    footerRight: 'Electron, React & pdf-lib',
  },
  'sikar-city-guide': {
    plateLabel: 'Plate 08 · Sikar Civic Web Portal Architecture',
    subtitle: 'Four-contributor student build maintained live for one year.',
    specs: [
      { code: '01', label: 'Team Split', detail: 'Coordinated 2 classmates + 1 junior developer' },
      { code: '02', label: 'Content Index', detail: 'Cataloged Sikar landmarks, history & local spots' },
      { code: '03', label: 'Frontend', detail: 'Hand-written HTML, CSS & vanilla JavaScript' },
      { code: '04', label: 'Release Triage', detail: 'Resolved launch-day domain upload failure' },
    ],
    footerRight: 'Class 9 Team Build',
  },
};

export const ProjectVisualPlate: React.FC<ProjectVisualPlateProps> = ({ slug, title }) => {
  const imagePlate = IMAGE_PLATES[slug];
  if (imagePlate) {
    if (imagePlate.secondarySrc) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <figure className="md:col-span-8 border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden group">
            <img
              src={imagePlate.src}
              alt={imagePlate.alt}
              width={2880}
              height={1800}
              loading="eager"
              fetchPriority="high"
              className="w-full aspect-[16/10] object-cover object-top block plate-mono"
            />
            <figcaption className="px-5 py-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
              <span>{imagePlate.captionLeft}</span>
              <span className="text-[var(--text-muted)]">{imagePlate.captionRight}</span>
            </figcaption>
          </figure>
          <figure className="md:col-span-4 border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden group flex flex-col">
            <div className="flex-1 overflow-hidden">
              <img
                src={imagePlate.secondarySrc}
                alt={imagePlate.secondaryAlt ?? imagePlate.alt}
                width={390}
                height={844}
                loading="lazy"
                className="w-full h-full object-cover object-top block plate-mono"
              />
            </div>
            <figcaption className="px-4 py-3.5 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
              {imagePlate.secondaryCaption}
            </figcaption>
          </figure>
        </div>
      );
    }

    return (
      <figure className="w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden group">
        <img
          src={imagePlate.src}
          alt={imagePlate.alt}
          width={1440}
          height={900}
          loading="eager"
          className="w-full max-h-[540px] object-cover object-top block plate-mono"
        />
        <figcaption className="px-6 py-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
          <span>{imagePlate.captionLeft}</span>
          <span className="text-[var(--text-muted)]">{imagePlate.captionRight}</span>
        </figcaption>
      </figure>
    );
  }

  const schematic = SCHEMATIC_PLATES[slug];
  if (schematic) {
    return (
      <div className="w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="px-6 py-5 border-b border-[var(--border-subtle)] flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <span className="text-xs text-[var(--accent-amber)]">{schematic.plateLabel}</span>
            <p className="text-base text-[var(--text-primary)] mt-1">{schematic.subtitle}</p>
          </div>
          <span className="text-xs text-[var(--text-muted)]">{schematic.footerRight}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
          {schematic.specs.map((item) => (
            <div key={item.code} className="p-6 border-b border-[var(--border-subtle)] last:border-b-0">
              <div className="flex items-baseline gap-3">
                <span className="figure-display text-2xl text-[var(--accent-amber)] tabular-nums">
                  {item.code}
                </span>
                <span className="text-sm text-[var(--text-primary)]">{item.label}</span>
              </div>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-secondary)]">
      Architecture & planning specification for {title}
    </div>
  );
};
