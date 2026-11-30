import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../content/projects';
import type { Project } from '../content/types';
import { Layers, Cpu, ArrowUpRight } from 'lucide-react';
import { ProjectVisualPlate } from '../components/ui/ProjectVisualPlate';
import { SystemArchitectureWorkbench } from '../components/ui/SystemArchitectureWorkbench';
import { RevealSection } from '../components/ui/RevealSection';

const CATEGORIES = [
  'All',
  'Client Work',
  'Team Leadership',
  'Full-Stack Web',
  'Systems & Tools',
] as const;

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeId, setActiveId] = useState<string>(projects[0]?.id ?? '');
  const [inspectorMode, setInspectorMode] = useState<'architecture' | 'plate'>('architecture');

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const spotlightProject: Project | undefined =
    filteredProjects.find((p) => p.id === activeId) ?? filteredProjects[0];

  return (
    <div className="flex flex-col pb-12">
      {/* Hero Stage: Darkroom Poster + Featured Live Plate */}
      <section className="min-h-[760px] flex items-center py-8 border-b border-[var(--border-subtle)]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <h1
              className="hero-name-in text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(3.75rem, 7.6vw, 7rem)', lineHeight: 1.0 }}
            >
              Projects and Systems
            </h1>

            <p className="text-xl text-[var(--text-secondary)] leading-relaxed max-w-[44ch]">
              Commercial sites, civic portals, and TypeScript tooling built with real constraints.
            </p>

            {/* Zero-radius Darkroom category filter */}
            <div
              className="w-full flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? projects.length
                    : projects.filter((p) => p.category === category).length;
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[44px] px-4 py-2 border text-sm transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap ${
                      active
                        ? 'border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                        : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--accent-amber)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{category}</span>
                    <span className="opacity-80 tabular-nums">{count}</span>
                  </button>
                );
              })}
            </div>

            <dl className="w-full grid grid-cols-3 gap-6 pt-5 border-t border-[var(--border-subtle)] text-sm">
              <div>
                <dt className="text-[var(--text-muted)]">Shipped</dt>
                <dd className="text-[var(--text-primary)] mt-1 tabular-nums">
                  {projects.filter((p) => p.status === 'completed').length} builds
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Active / Planned</dt>
                <dd className="text-[var(--accent-amber)] mt-1 tabular-nums">
                  {projects.filter((p) => p.status === 'in-progress').length} active ·{' '}
                  {projects.filter((p) => p.status === 'concept').length} planned
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Showing</dt>
                <dd className="text-[var(--text-primary)] mt-1 tabular-nums">
                  {filteredProjects.length} of {projects.length}
                </dd>
              </div>
            </dl>
          </div>

          <figure className="lg:col-span-7 flex flex-col gap-2.5 group">
            <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <img
                src="/captures/samrish-desktop.png"
                alt="Live commercial website built for samrish.in"
                width={2880}
                height={1800}
                loading="eager"
                fetchPriority="high"
                className="w-full aspect-[16/10] object-cover object-top block plate-mono"
              />
            </div>
            <figcaption className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>Plate 01 · Featured live build: samrish.in</span>
              <span className="tabular-nums">2025 to 2026</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Section 1: Collector's Index Ledger */}
      <RevealSection className="pt-24 pb-20 border-b border-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2
            className="text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)', lineHeight: 1.02 }}
          >
            Build Index
          </h2>
          <span className="text-sm text-[var(--text-muted)] tabular-nums">
            Select a row to inspect architecture and plates
          </span>
        </div>

        <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 pb-3 text-xs text-[var(--text-muted)] border-b border-[var(--border-subtle)]">
          <span className="md:col-span-4">Build</span>
          <span className="md:col-span-4">Summary</span>
          <span className="md:col-span-2">Status</span>
          <span className="md:col-span-2 text-right">Case study</span>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
          {filteredProjects.map((project: Project, idx: number) => {
            const isSelected = spotlightProject?.id === project.id;
            const statusLabel =
              project.status === 'in-progress'
                ? 'In progress'
                : project.status === 'concept'
                  ? 'Planned'
                  : project.status === 'archived'
                    ? 'Archived'
                    : 'Completed';
            const statusHighlight =
              project.status === 'in-progress'
                ? 'text-[var(--accent-amber)]'
                : project.status === 'concept'
                  ? 'text-[var(--text-muted)]'
                  : 'text-[var(--text-primary)]';
            return (
              <div
                key={project.id}
                className={`py-5 px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors ${
                  isSelected
                    ? 'bg-[var(--bg-surface)] border-l-2 border-l-[var(--accent-amber)]'
                    : 'hover:bg-[var(--bg-surface)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className="md:col-span-4 min-h-[44px] text-left cursor-pointer flex items-baseline gap-4"
                >
                  <span className="figure-display text-2xl text-[var(--accent-amber)] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg text-[var(--text-primary)]">{project.title}</span>
                </button>

                <p className="md:col-span-4 text-sm text-[var(--text-secondary)]">
                  {project.oneLiner}
                </p>

                <div className="md:col-span-2 flex flex-col gap-0.5 text-xs">
                  <span className={statusHighlight}>{statusLabel}</span>
                  <span className="text-[var(--text-muted)] tabular-nums">{project.period}</span>
                </div>

                <div className="md:col-span-2 flex items-center md:justify-end">
                  {project.hasDetailPage ? (
                    <Link
                      to={`/projects/${project.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-1 text-sm editorial-link whitespace-nowrap"
                    >
                      <span>Case study</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveId(project.id)}
                      className="min-h-[44px] inline-flex items-center text-sm text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Inspect</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </RevealSection>

      {/* Section 2: Interactive Inspector & Dual Product Plates (Grained Darkroom Well) */}
      <RevealSection className="mt-24 well-grained border border-[var(--border-subtle)] px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-sm text-[var(--accent-amber)] tabular-nums">
              {spotlightProject?.category ?? 'System'} · {spotlightProject?.period}
            </span>
            <h2
              className="text-[var(--text-primary)] mt-2"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', lineHeight: 1.02 }}
            >
              {spotlightProject?.title ?? 'System Inspector'}
            </h2>
          </div>

          <div
            className="inline-flex border border-[var(--border-subtle)] bg-[var(--bg-primary)] divide-x divide-[var(--border-subtle)] self-start sm:self-end"
            role="tablist"
            aria-label="Inspector view mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={inspectorMode === 'architecture'}
              onClick={() => setInspectorMode('architecture')}
              className={`min-h-[44px] px-4 text-sm transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap ${
                inspectorMode === 'architecture'
                  ? 'bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Cpu size={14} aria-hidden="true" />
              <span>Architecture</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inspectorMode === 'plate'}
              onClick={() => setInspectorMode('plate')}
              className={`min-h-[44px] px-4 text-sm transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap ${
                inspectorMode === 'plate'
                  ? 'bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers size={14} aria-hidden="true" />
              <span>Visual plate</span>
            </button>
          </div>
        </div>

        {spotlightProject && (
          <div className="flex flex-col gap-8">
            {inspectorMode === 'architecture' ? (
              <SystemArchitectureWorkbench
                project={spotlightProject}
                headingLevel="h3"
                showCapture={spotlightProject.id !== 'samrish-client-site'}
              />
            ) : (
              <ProjectVisualPlate slug={spotlightProject.slug} title={spotlightProject.title} />
            )}

            {spotlightProject.id === 'samrish-client-site' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <figure className="md:col-span-8 group flex flex-col gap-2">
                  <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)] aspect-[16/10]">
                    <img
                      src="/captures/samrish-desktop.png"
                      alt="samrish.in live desktop storefront capture"
                      width={1440}
                      height={900}
                      loading="lazy"
                      className="w-full h-full object-cover object-top block plate-mono"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Plate 02 · samrish.in desktop production</span>
                    <span>1440px viewport</span>
                  </figcaption>
                </figure>

                <figure className="md:col-span-4 group flex flex-col gap-2">
                  <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)] aspect-[9/14] md:aspect-auto md:h-full">
                    <img
                      src="/captures/samrish-phone.png"
                      alt="samrish.in live mobile storefront capture"
                      width={390}
                      height={844}
                      loading="lazy"
                      className="w-full h-full object-cover object-top block plate-mono"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Plate 03 · Mobile view</span>
                    <span>390px</span>
                  </figcaption>
                </figure>
              </div>
            )}
          </div>
        )}
      </RevealSection>

      {/* Section 3: Direct Contact Mast */}
      <RevealSection className="mt-24 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 sm:px-10 lg:px-12 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2
            className="text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 3.75rem)', lineHeight: 1.02 }}
          >
            Want to talk architecture or shipping?
          </h2>
          <p className="mt-3 text-lg text-[var(--text-secondary)]">
            Reach out for technical reviews, admissions context, or collaboration.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to="/contact" className="btn-primary">
            <span>Get in touch</span>
          </Link>
          <Link to="/journey" className="btn-secondary">
            <span>Read journey</span>
          </Link>
        </div>
      </RevealSection>
    </div>
  );
};
