import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code2, Cpu, FolderGit2, GitBranch, Layers } from 'lucide-react';
import type { Project } from '../../content/types';

interface ArchSpec {
  nodes: { label: string; sub: string }[];
  latencyNote: string;
  snippetTitle: string;
  snippet: string;
  capture?: string;
  captureAlt?: string;
}

const ARCH_SPECS: Record<string, ArchSpec> = {
  'samrish-client-site': {
    nodes: [
      { label: 'Next.js 15 App', sub: 'React 19 + TS' },
      { label: 'Tailwind v4', sub: 'Responsive UI' },
      { label: 'Nodemailer', sub: 'Booking flow' },
      { label: 'Production Host', sub: 'samrish.in' },
    ],
    latencyNote: 'Next.js 15 + React 19 production storefront and first earned client income.',
    snippetTitle: 'delivery-profile.ts',
    snippet: `// Production stack for samrish.in commercial storefront
export const deliveryProfile = {
  framework: "Next.js 15.4.9 + React 19",
  styling: "Tailwind CSS v4 + Motion",
  mailer: "Nodemailer inquiry pipeline",
  outcome: "Live production commercial deployment",
} as const;`,
    capture: '/captures/samrish-desktop.png',
    captureAlt: 'Live desktop capture of samrish.in commercial site',
  },
  'skill-manager': {
    nodes: [
      { label: 'Rust / Tauri', sub: 'Desktop & CLI' },
      { label: 'Policy Engine', sub: 'User & project' },
      { label: '19-Tool MCP', sub: 'Approval-gated' },
      { label: 'NSIS Release', sub: 'SHA-256 Win64' },
    ],
    latencyNote: 'Local-first Rust/Tauri control plane with 19-tool approval-gated MCP server.',
    snippetTitle: 'capability-policy.ts',
    snippet: `export interface CapabilityGrant {
  scope: "user" | "project" | "session";
  source: "local" | "commit-pinned-github";
  requiresApproval: boolean;
  installerSha256: string;
}`,
    capture: '/captures/skill-manager-ui.png',
    captureAlt: 'Skill Manager desktop control plane capture',
  },
  'second-brain': {
    nodes: [
      { label: 'Compose UI', sub: 'Android SDK 35' },
      { label: 'FTS Index', sub: 'Local search' },
      { label: 'Biometric Prompt', sub: 'Safe auth flow' },
      { label: 'Adapter Layer', sub: '4-part answer' },
    ],
    latencyNote: 'Offline-first Kotlin + Jetpack Compose Android app with FTS & biometric lock.',
    snippetTitle: 'AnswerContract.kt',
    snippet: `data class GroundedAnswer(
  val answer: String,
  val evidenceIds: List<String>,
  val confidence: String,
  val limitations: String
)`,
    capture: '/captures/second-brain-og.png',
    captureAlt: 'Second Brain Android identity and feature plate',
  },
  'orbit-launcher': {
    nodes: [
      { label: 'Radial Window', sub: 'Geometry check' },
      { label: 'Electron Shell', sub: 'TS + Vite UI' },
      { label: 'Win32 Bridge', sub: 'App & game scan' },
      { label: 'Test Suite', sub: 'NSIS / AppX' },
    ],
    latencyNote: 'Automated Win32 launch, game detection, and radial windowing verification.',
    snippetTitle: 'radial-geometry.ts',
    snippet: `export interface OrbitSlice {
  id: string;
  targetPath: string;
  source: "win32-launch" | "game-detect";
  verifiedAngleDeg: number;
}`,
  },
  'agent-control-ui': {
    nodes: [
      { label: 'Tauri v2', sub: 'Rust backend' },
      { label: 'State Machine', sub: 'Queued or active' },
      { label: 'Log Stream', sub: 'Non-blocking UI' },
      { label: 'Cargo Tests', sub: 'Signed builds' },
    ],
    latencyNote: 'Tauri v2 + Rust autonomous agent orchestration with cargo tests and signing.',
    snippetTitle: 'worker-state.ts',
    snippet: `export type WorkerPhase =
  | { status: "idle" }
  | { status: "running"; startedAt: number; step: string }
  | { status: "paused"; checkpointId: string }
  | { status: "completed"; summary: string };`,
    capture: '/captures/agent-control-office.png',
    captureAlt: 'Agent Control desktop office interface capture',
  },
  'scan-to-ui': {
    nodes: [
      { label: 'HP M1005 MFP', sub: 'Scanner hardware' },
      { label: 'Native Bridge', sub: 'Windows IPC' },
      { label: 'React + TS', sub: 'Scan workspace' },
      { label: 'PDF Export', sub: 'pdf-lib merge' },
    ],
    latencyNote: 'Native Windows scanner bridge paired with Electron + pdf-lib multi-page export.',
    snippetTitle: 'scan-pipeline.ts',
    snippet: `export interface ScanJob {
  device: "HP LaserJet M1005 MFP";
  dpi: 300 | 600;
  outputFormat: "pdf-lib-multipage";
  packaging: "electron-win-portable";
}`,
  },
  'sikar-city-guide': {
    nodes: [
      { label: 'Team Split', sub: '4 contributors' },
      { label: 'UI and Logic', sub: 'HTML, CSS, JS' },
      { label: 'Release Triage', sub: 'Domain hotfix' },
      { label: 'Live Civic Site', sub: '1 year uptime' },
    ],
    latencyNote: 'Four-person team coordination and launch-day domain recovery.',
    snippetTitle: 'release-checklist.ts',
    snippet: `// Team workflow established across layout and JS sub-tasks
interface ReleaseGate {
  owners: ["Lead", "UI (x2)", "Junior Dev"];
  fallbackHost: "verified-domain";
  lesson: "Composure during launch-day DNS and asset triage";
}`,
  },
  'portfolio-v1': {
    nodes: [
      { label: 'Head Guard', sub: 'Zero-flash theme' },
      { label: 'React Router', sub: 'Multi-page SPA' },
      { label: 'Three.js + CSS', sub: 'Darkroom UI' },
      { label: 'Static Edge', sub: 'Vite build' },
    ],
    latencyNote: 'Multi-page routing, zero-flash theme bootstrap, and verified accessibility.',
    snippetTitle: 'theme-bootstrap.ts',
    snippet: `// Synchronizes dark/light preference before React mounts (0ms flash)
try {
  const mode = localStorage.getItem("hemant-theme") ?? "dark";
  document.documentElement.classList.toggle("dark", mode === "dark");
} catch { /* fallback to default darkroom amber theme */ }`,
    capture: '/captures/portfolio-home.png',
    captureAlt: 'Live Darkroom portfolio home capture',
  },
  'meet-india-journeys': {
    nodes: [
      { label: '3D Monument', sub: 'Landing scene' },
      { label: 'Walking Avatar', sub: 'Scroll trigger' },
      { label: '38-Doc Pack', sub: '5 skills ready' },
      { label: 'Enquiry Flow', sub: 'No checkout' },
    ],
    latencyNote: 'Tourism redesign build pack: 3D monument stage and enquiry-first booking.',
    snippetTitle: 'tour-enquiry.ts',
    snippet: `export interface TourEnquiryIntent {
  monumentSlug: string;
  partySize: number;
  checkoutMode: "enquiry-only";
}`,
  },
  'pulse-notch': {
    nodes: [
      { label: 'Hot Zone', sub: 'Notch trigger' },
      { label: 'Drop Stash', sub: 'Auto-clear timer' },
      { label: 'Local AI', sub: 'Opt-in blocks' },
      { label: 'Block SDK', sub: 'Visual + code' },
    ],
    latencyNote: 'Tauri v2 + Rust floating notch drop zone with opt-in local AI blocks.',
    snippetTitle: 'notch-block.ts',
    snippet: `export interface PulseBlock {
  kind: "text" | "image" | "link" | "file" | "ai-action";
  execution: "local-first" | "api-fallback";
  autoClearSec: number;
}`,
  },
  'lifeos-planner': {
    nodes: [
      { label: 'Focus Blocks', sub: 'Daily schedule' },
      { label: 'App Blocker', sub: 'Android guard' },
      { label: 'Web Sync', sub: 'Cross-device' },
      { label: 'PRD v0.2', sub: 'Buildathon base' },
    ],
    latencyNote: 'Android + web life planner designed around distraction blocking.',
    snippetTitle: 'focus-guard.ts',
    snippet: `export interface FocusSession {
  blockName: string;
  blockedPackages: string[];
  targetMinutes: number;
}`,
  },
};

interface Props {
  project: Project;
  headingLevel?: 'h2' | 'h3' | 'h4';
  showCapture?: boolean;
}

export const SystemArchitectureWorkbench: React.FC<Props> = ({
  project,
  headingLevel = 'h3',
  showCapture = true,
}) => {
  const [activeTab, setActiveTab] = useState<'context' | 'decisions' | 'code'>('context');
  const spec = ARCH_SPECS[project.id] ?? ARCH_SPECS['portfolio-v1'];
  const SubHeading = headingLevel;

  return (
    <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-2.5 text-sm text-[var(--accent-amber)]">
          <Cpu size={16} aria-hidden="true" />
          <span>System topology for {project.title}</span>
        </div>
        <span className="text-sm text-[var(--text-muted)] tabular-nums">
          {project.status}, {project.period}
        </span>
      </div>

      {showCapture && spec.capture && (
        <figure className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <img
            src={spec.capture}
            alt={spec.captureAlt || project.title}
            width={2880}
            height={1800}
            loading="eager"
            fetchPriority="high"
            className="w-full aspect-[16/10] object-cover object-top block plate-mono"
          />
          <figcaption className="px-4 py-2.5 text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
            Live deployment screenshot captured from samrish.in
          </figcaption>
        </figure>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[var(--border-subtle)]">
        {spec.nodes.map((node, i) => (
          <div key={node.label} className="flex flex-col gap-1 pr-2">
            <span className="text-xs text-[var(--accent-amber)] tabular-nums">
              0{i + 1}
            </span>
            <div className="text-sm text-[var(--text-primary)]">
              {node.label}
            </div>
            <div className="text-xs text-[var(--text-muted)]">{node.sub}</div>
          </div>
        ))}
      </div>

      <p className="text-sm text-[var(--text-secondary)]">{spec.latencyNote}</p>

      <div className="flex flex-wrap items-center gap-6 border-b border-[var(--border-subtle)]" role="tablist" aria-label="Architecture views">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'context'}
          onClick={() => setActiveTab('context')}
          className={`min-h-[44px] inline-flex items-center gap-2 pb-2.5 -mb-px border-b-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${activeTab === 'context'
            ? 'border-[var(--accent-amber)] text-[var(--text-primary)]'
            : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
        >
          <Layers size={14} aria-hidden="true" />
          <span>Context and outcome</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'decisions'}
          onClick={() => setActiveTab('decisions')}
          className={`min-h-[44px] inline-flex items-center gap-2 pb-2.5 -mb-px border-b-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${activeTab === 'decisions'
            ? 'border-[var(--accent-amber)] text-[var(--text-primary)]'
            : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
        >
          <GitBranch size={14} aria-hidden="true" />
          <span>Key trade-offs</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'code'}
          onClick={() => setActiveTab('code')}
          className={`min-h-[44px] inline-flex items-center gap-2 pb-2.5 -mb-px border-b-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${activeTab === 'code'
            ? 'border-[var(--accent-amber)] text-[var(--text-primary)]'
            : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
        >
          <Code2 size={14} aria-hidden="true" />
          <span>Contract sketch</span>
        </button>
      </div>

      {activeTab === 'context' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="flex flex-col gap-2">
            <SubHeading className="text-sm font-semibold text-[var(--accent-amber)]">
              Problem statement
            </SubHeading>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">{project.problem}</p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.context}</p>
          </div>
          <div className="flex flex-col gap-2 md:border-l md:border-[var(--border-subtle)] md:pl-6">
            <SubHeading className="text-sm text-[var(--accent-amber)]">
              Verified outcome and lessons
            </SubHeading>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{project.resultsAndLearnings}</p>
            <span className="text-xs text-[var(--text-muted)] pt-2">
              Role: {project.role}
            </span>
          </div>
        </div>
      )}

      {activeTab === 'decisions' && (
        <ul className="flex flex-col gap-2.5 pt-2">
          {project.keyDecisions.map((decision, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-[var(--text-primary)] leading-relaxed">
              <span className="font-semibold text-[var(--accent-amber)] tabular-nums">0{idx + 1}</span>
              <span>{decision}</span>
            </li>
          ))}
        </ul>
      )}

      {activeTab === 'code' && (
        <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
          <div className="px-4 py-2 border-b border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span className="font-mono">{spec.snippetTitle}</span>
            <span>TypeScript</span>
          </div>
          <pre className="p-4 text-xs font-mono text-[var(--text-primary)] overflow-x-auto leading-relaxed">
            <code>{spec.snippet}</code>
          </pre>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span key={tech} className="tech-chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-[var(--border-subtle)] text-sm font-semibold">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] py-2 inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
          >
            <span>Visit live site</span>
          </a>
        )}
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] py-2 inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
          >
            <FolderGit2 size={14} aria-hidden="true" />
            <span>View source</span>
          </a>
        )}
        {project.hasDetailPage && (
          <Link
            to={`/projects/${project.slug}`}
            className="min-h-[44px] py-2 inline-flex items-center gap-1.5 text-[var(--accent-amber)] hover:underline"
          >
            <span>Read full case study</span>
          </Link>
        )}
      </div>
    </div>
  );
};
