import React, { useState } from 'react';
import { siteConfig } from '../content/siteConfig';
import { Mail, Copy, Check, ArrowUpRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(siteConfig.email);
      } else {
        const el = document.createElement('textarea');
        el.value = siteConfig.email;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Failed to copy email:', err);
    }
  };

  return (
    <div className="flex flex-col gap-24 pb-12">
      <section className="min-h-[700px] flex flex-col justify-between gap-10 border-b border-[var(--border-subtle)] py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h1
              className="font-heading font-bold tracking-[-0.03em] leading-[0.98] text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)' }}
            >
              Get in touch.
            </h1>
            <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-[44ch]">
              Open to university admissions, technical mentorship, research, and software engineering conversations.
            </p>
            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] pt-2">
              <MapPin size={15} className="text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
              <span>{siteConfig.location}, {siteConfig.statusText}</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-amber)]">
                <Mail size={16} aria-hidden="true" />
                <span>Primary email</span>
              </div>

              <span className="text-lg sm:text-2xl font-bold text-[var(--text-primary)] break-all select-all">
                {siteConfig.email.toLowerCase()}
              </span>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="btn-primary"
                >
                  <span>Open email client</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-secondary cursor-pointer"
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-[var(--accent-sage)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex items-center justify-between hover:border-[var(--accent-amber)] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <GithubIcon size={20} className="text-[var(--text-primary)]" />
                  <div>
                    <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">GitHub</h2>
                    <span className="text-xs text-[var(--text-muted)]">@Hemant-beginner</span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)]" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex items-center justify-between hover:border-[var(--accent-amber)] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <LinkedinIcon size={20} className="text-[var(--accent-cyan)]" />
                  <div>
                    <h2 className="font-heading text-base font-bold text-[var(--text-primary)]">LinkedIn</h2>
                    <span className="text-xs text-[var(--text-muted)]">Hemant Choudhary</span>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--border-subtle)] text-sm">
          <div>
            <dt className="text-[var(--text-muted)]">Location</dt>
            <dd className="font-semibold text-[var(--text-primary)] mt-1">{siteConfig.location}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Availability</dt>
            <dd className="font-semibold text-[var(--accent-sage)] mt-1">{siteConfig.statusText}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Time zone</dt>
            <dd className="font-semibold text-[var(--text-primary)] mt-1 tabular-nums">UTC+5:30 (IST)</dd>
          </div>
        </dl>
      </section>
    </div>
  );
};
