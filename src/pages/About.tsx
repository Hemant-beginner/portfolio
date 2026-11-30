import React from 'react';
import { Link } from 'react-router-dom';
import { aboutContent } from '../content/about';
import { ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="flex flex-col gap-32 pb-12">
      <section className="min-h-[700px] flex flex-col justify-between gap-10 border-b border-[var(--border-subtle)] py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h1
              className="font-heading font-bold tracking-[-0.03em] leading-[0.98] text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)' }}
            >
              About Hemant
            </h1>
            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-[44ch]">
              {aboutContent.heroStatement}
            </p>
            <div className="pt-2">
              <Link to="/contact" className="btn-primary">
                <span>Start a conversation</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
            {aboutContent.introParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--border-subtle)] text-sm">
          <div>
            <dt className="text-[var(--text-muted)]">Origin</dt>
            <dd className="font-semibold text-[var(--text-primary)] mt-1">Sikar, Rajasthan, India</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Focus</dt>
            <dd className="font-semibold text-[var(--text-primary)] mt-1">Systems Engineering and Web UI</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Intake</dt>
            <dd className="font-semibold text-[var(--accent-sage)] mt-1">Fall 2027 CS Applicant</dd>
          </div>
        </dl>
      </section>

      <section className="flex flex-col gap-8">
        <h2
          className="font-heading font-bold text-[var(--text-primary)] leading-[1.08]"
          style={{ fontSize: 'clamp(2.5rem, 4vw, 3rem)' }}
        >
          Core principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-[var(--border-subtle)] pt-8">
          {aboutContent.coreValues.map((val, idx) => (
            <div
              key={val.title}
              className="pb-6 border-b border-[var(--border-subtle)] flex flex-col gap-2.5"
            >
              <span className="text-xs font-semibold text-[var(--accent-amber)] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                {val.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[58ch]">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <h2
          className="font-heading font-bold text-[var(--text-primary)] leading-[1.08]"
          style={{ fontSize: 'clamp(2.5rem, 4vw, 3rem)' }}
        >
          Verified experience
        </h2>
        <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {aboutContent.verifiedExperience.map((exp, idx) => (
            <div
              key={idx}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
            >
              <div className="md:col-span-3 flex flex-col gap-1">
                <span className="text-sm font-semibold text-[var(--accent-amber)] tabular-nums">
                  {exp.period}
                </span>
                <span className="text-xs text-[var(--text-muted)]">{exp.organization}</span>
              </div>
              <div className="md:col-span-9 flex flex-col gap-1.5">
                <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                  {exp.role}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
                  {exp.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
