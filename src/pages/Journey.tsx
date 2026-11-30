import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { journeyMilestones } from '../content/journey';
import { RevealSection } from '../components/ui/RevealSection';

export const Journey: React.FC = () => {
  const [onlyTurningPoints, setOnlyTurningPoints] = useState(false);

  const displayed = onlyTurningPoints
    ? journeyMilestones.filter((m) => m.turningPoint)
    : journeyMilestones;

  const turningPointCount = journeyMilestones.filter((m) => m.turningPoint).length;

  return (
    <div className="flex flex-col pb-12">
      {/* Hero Stage: Darkroom Chronological Index */}
      <section className="flex flex-col gap-10 pt-8 pb-12 border-b border-[var(--border-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h1
              className="hero-name-in text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(4rem, 9vw, 8.25rem)', lineHeight: 1.0 }}
            >
              Still becoming.
            </h1>
            <p className="text-xl sm:text-2xl text-[var(--text-secondary)] max-w-[46ch] leading-relaxed">
              A chronological record from Rajasthan to my gap year.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyTurningPoints(false)}
              className={`min-h-[44px] px-5 py-2 border text-sm transition-colors cursor-pointer whitespace-nowrap ${!onlyTurningPoints
                ? 'border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--accent-amber)] hover:text-[var(--text-primary)]'
                }`}
            >
              All chapters ({journeyMilestones.length})
            </button>
            <button
              type="button"
              onClick={() => setOnlyTurningPoints(true)}
              className={`min-h-[44px] px-5 py-2 border text-sm transition-colors cursor-pointer whitespace-nowrap ${onlyTurningPoints
                ? 'border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--accent-amber)] hover:text-[var(--text-primary)]'
                }`}
            >
              Turning points ({turningPointCount})
            </button>
          </div>
        </div>

        {/* Monumental Hairline Ledger */}
        <dl className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--border-subtle)] divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)] pt-8">
          <div className="py-4 md:py-0 md:pr-8">
            <dt className="text-sm text-[var(--text-muted)]">Span</dt>
            <dd
              className="figure-display text-[var(--text-primary)] mt-2 tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 4.2vw, 3.75rem)', lineHeight: 1.0 }}
            >
              Childhood to 2026
            </dd>
          </div>
          <div className="py-4 md:py-0 md:px-8">
            <dt className="text-sm text-[var(--text-muted)]">Chapters recorded</dt>
            <dd
              className="figure-display text-[var(--text-primary)] mt-2 tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 4.2vw, 3.75rem)', lineHeight: 1.0 }}
            >
              {journeyMilestones.length} entries
            </dd>
          </div>
          <div className="py-4 md:py-0 md:pl-8">
            <dt className="text-sm text-[var(--text-muted)]">Turning points</dt>
            <dd
              className="figure-display text-[var(--accent-amber)] mt-2 tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 4.2vw, 3.75rem)', lineHeight: 1.0 }}
            >
              {turningPointCount} inflection moments
            </dd>
          </div>
        </dl>
      </section>

      {/* Chronological Plates */}
      <RevealSection className="divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
        {displayed.map((milestone, index) => (
          <article
            key={milestone.id}
            className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
          >
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="flex items-baseline gap-4">
                <span
                  className="figure-display text-[var(--accent-amber)] tabular-nums"
                  style={{ fontSize: 'clamp(2.75rem, 4vw, 3.5rem)', lineHeight: 1 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm text-[var(--text-primary)] tabular-nums">
                    {milestone.yearOrGrade}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{milestone.era}</span>
                </div>
              </div>

              {milestone.turningPoint && (
                <span className="inline-flex self-start px-2.5 py-1 border border-[var(--accent-amber)] text-xs text-[var(--accent-amber)]">
                  Turning point
                </span>
              )}

              {milestone.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {milestone.tags.map((tag) => (
                    <span key={tag} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-8 flex flex-col gap-5">
              <h2
                className="text-[var(--text-primary)]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.02 }}
              >
                {milestone.title}
              </h2>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
                {milestone.whatHappened}
              </p>

              <p className="well-grained border border-[var(--border-subtle)] border-l-2 border-l-[var(--accent-amber)] px-5 py-4 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed max-w-[60ch]">
                {milestone.whatILearned}
              </p>
            </div>
          </article>
        ))}
      </RevealSection>

      {/* Bottom Navigation Mast */}
      <RevealSection className="mt-24 well-grained border border-[var(--border-strong)] px-6 sm:px-10 lg:px-12 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2
            className="text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 3.75rem)', lineHeight: 1.02 }}
          >
            From chapters to shipped work.
          </h2>
          <p className="mt-3 text-lg text-[var(--text-secondary)]">
            Inspect the software and court discipline built along the way.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to="/projects" className="btn-primary">
            <span>See what I built</span>
          </Link>
          <Link to="/basketball" className="btn-secondary">
            <span>Read court story</span>
          </Link>
        </div>
      </RevealSection>
    </div>
  );
};
