import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../content/projects';
import { ArrowLeft, ArrowUpRight, FolderGit2, CheckCircle2 } from 'lucide-react';
import { SystemArchitectureWorkbench } from '../components/ui/SystemArchitectureWorkbench';

export const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="py-16 flex flex-col items-start gap-4">
        <span className="text-sm font-semibold text-[var(--accent-amber)]">404, Project not found</span>
        <h1 className="font-heading text-3xl font-bold text-[var(--text-primary)]">
          This project entry does not exist.
        </h1>
        <Link to="/projects" className="btn-secondary">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-12 pb-12">
      <Link
        to="/projects"
        className="min-h-[44px] py-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--accent-amber)] transition-colors self-start"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>Back to projects</span>
      </Link>

      <section className="flex flex-col gap-4 pb-8 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--text-muted)]">
          <span className="text-[var(--accent-amber)] font-semibold">{project.category}</span>
          <span className="tabular-nums">{project.period}</span>
          <span className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--accent-sage)] text-xs font-semibold">
            {project.status}
          </span>
        </div>

        <h1
          className="font-heading font-bold tracking-[-0.03em] leading-[1.02] text-[var(--text-primary)]"
          style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
        >
          {project.title}
        </h1>

        <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
          {project.oneLiner}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Visit live site</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <FolderGit2 size={14} aria-hidden="true" />
              <span>Source repository</span>
            </a>
          )}
        </div>
      </section>

      <SystemArchitectureWorkbench project={project} headingLevel="h2" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[var(--border-subtle)] pt-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-3">
            The problem
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
            {project.problem}
          </p>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-3">
            Context and role
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-3 max-w-[60ch]">
            {project.context}
          </p>
          <span className="text-sm text-[var(--text-muted)]">
            Role: <strong className="text-[var(--text-primary)]">{project.role}</strong>
          </span>
        </div>
      </div>

      <section className="border-t border-[var(--border-subtle)] pt-8">
        <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-4">
          Key engineering decisions
        </h2>
        <ul className="flex flex-col gap-3">
          {project.keyDecisions.map((decision, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)] max-w-[62ch]">
              <CheckCircle2 size={17} className="text-[var(--accent-sage)] shrink-0 mt-1" aria-hidden="true" />
              <span>{decision}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[var(--border-subtle)] pt-8">
        <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-3">
          Results and learnings
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-5 max-w-[62ch]">
          {project.resultsAndLearnings}
        </p>
        <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-subtle)]">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
