import React from 'react';
import { Link } from 'react-router-dom';
import { basketballData } from '../content/basketball';
import { RevealSection } from '../components/ui/RevealSection';
import { AthleteDummy3D } from '../components/ui/AthleteDummy3D';

const COURT_LEDGER = [
  { label: 'Role', value: 'U19 Captain', sub: 'School team captaincy' },
  { label: 'Position', value: 'Guard / Center', sub: 'Two-way versatility' },
  { label: 'Milestone', value: '3rd Place', sub: 'Plasana District, 2024' },
  { label: 'Routine', value: '05:30 AM', sub: '30m early + mentoring', accent: true },
];

export const Basketball: React.FC = () => {
  return (
    <div className="flex flex-col pb-12">
      {/* Hero Stage: Darkroom Poster + Court Ledger */}
      <section className="flex flex-col gap-12 pt-8 pb-12 border-b border-[var(--border-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h1
              className="hero-name-in text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(3.75rem, 8.2vw, 7.5rem)', lineHeight: 1.0 }}
            >
              {basketballData.headline}
            </h1>
            <p className="text-xl text-[var(--text-secondary)] leading-relaxed max-w-[50ch]">
              {basketballData.subheadline}
            </p>
          </div>

          <p className="lg:col-span-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed lg:border-l lg:border-[var(--border-subtle)] lg:pl-8">
            {basketballData.overview}
          </p>
        </div>

        {/* Monumental Hairline Court Ledger */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-[var(--border-subtle)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)] pt-8">
          {COURT_LEDGER.map((item) => (
            <div key={item.label} className="py-4 lg:py-0 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <dt className="text-sm text-[var(--text-muted)]">{item.label}</dt>
              <dd
                className={`figure-display mt-2 tabular-nums ${
                  item.accent ? 'text-[var(--accent-amber)]' : 'text-[var(--text-primary)]'
                }`}
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)', lineHeight: 1.0 }}
              >
                {item.value}
              </dd>
              <p className="mt-1.5 text-xs text-[var(--text-muted)]">{item.sub}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* Section 1: Interactive 3D Physical Profile Dummy */}
      <RevealSection className="pt-20 pb-20 border-b border-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2
            className="text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', lineHeight: 1.02 }}
          >
            3D Physical Profile
          </h2>
          <span className="text-sm text-[var(--text-muted)]">
            Adjust measurements to update 3D proportions live
          </span>
        </div>
        <AthleteDummy3D />
      </RevealSection>

      {/* Section 2: Four Court Chapters */}
      <RevealSection className="pt-20 pb-20 border-b border-[var(--border-subtle)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {basketballData.chapters.map((chapter, idx) => (
            <article
              key={chapter.id}
              className="well-grained border border-[var(--border-subtle)] p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="figure-display text-[var(--accent-amber)] tabular-nums"
                      style={{ fontSize: '2.5rem', lineHeight: 1 }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-[var(--text-primary)] tabular-nums">
                      {chapter.period}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">{chapter.roleOrPosition}</span>
                </div>

                <h2
                  className="text-[var(--text-primary)]"
                  style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', lineHeight: 1.04 }}
                >
                  {chapter.title}
                </h2>

                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  {chapter.summary}
                </p>
              </div>

              <div className="flex flex-col gap-5 pt-5 border-t border-[var(--border-subtle)] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <span className="text-xs text-[var(--text-primary)] block mb-1.5">
                      Strengths
                    </span>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {chapter.strengths.join(', ')}
                    </p>
                  </div>
                  <div className="sm:border-l sm:border-[var(--border-subtle)] sm:pl-5">
                    <span className="text-xs text-[var(--accent-amber)] block mb-1.5">
                      Worked on
                    </span>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {chapter.honestWeaknesses.join(', ')}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-[var(--text-muted)] pt-4 border-t border-[var(--border-subtle)]">
                  {chapter.keyTakeaways.map((takeaway, tIdx) => (
                    <li key={tIdx} className="leading-relaxed">
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* Section 2: Honest Record Note & Mast */}
      <RevealSection className="mt-20 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 sm:px-10 lg:px-12 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-xs text-[var(--accent-amber)]">Verified athletic record</span>
          <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {basketballData.metricsAndStatsNote}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to="/journey" className="btn-primary">
            <span>Read full journey</span>
          </Link>
          <Link to="/contact" className="btn-secondary">
            <span>Get in touch</span>
          </Link>
        </div>
      </RevealSection>
    </div>
  );
};
