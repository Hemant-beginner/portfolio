import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../content/siteConfig';
import { RevealSection } from '../components/ui/RevealSection';

export const Privacy: React.FC = () => {
  return (
    <div className="flex flex-col pb-12">
      <section className="pt-8 pb-12 border-b border-[var(--border-subtle)]">
        <h1
          className="hero-name-in text-[var(--text-primary)]"
          style={{ fontSize: 'clamp(3.75rem, 8vw, 7rem)', lineHeight: 1.0 }}
        >
          Privacy &amp; Data Notice
        </h1>
        <p className="mt-4 text-xl text-[var(--text-secondary)] max-w-[52ch] leading-relaxed">
          How this static portfolio handles browser storage, hosting, and email.
        </p>
        <p className="mt-3 text-xs text-[var(--text-muted)]">
          Controller: {siteConfig.fullName} · {siteConfig.location} · Last updated: November 29, 2026
        </p>
      </section>

      <RevealSection className="pt-16 pb-16 divide-y divide-[var(--border-subtle)] border-b border-[var(--border-subtle)]">
        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <h2 className="md:col-span-4 text-2xl sm:text-3xl text-[var(--text-primary)]">
            01 · Zero Tracking
          </h2>
          <p className="md:col-span-8 text-base text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
            This site sets zero cookies, runs zero third-party analytics or ad trackers, and loads fonts locally from the site bundle without calling external font CDNs.
          </p>
        </div>

        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <h2 className="md:col-span-4 text-2xl sm:text-3xl text-[var(--text-primary)]">
            02 · Browser Storage
          </h2>
          <div className="md:col-span-8 flex flex-col gap-3 text-base text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
            <p>
              Two functional keys may be stored locally in your browser via <code>localStorage</code> and are never transmitted to any server:
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm">
              <li>
                <code>hemant-theme</code> — remembers your Darkroom amber or fibre-paper theme preference.
              </li>
              <li>
                <code>hemant-athlete-physical-profile-v1</code> — saves optional edits you make in the 3D physical dummy on the Athletics page. You can clear it anytime using Reset or browser site-data settings.
              </li>
            </ul>
          </div>
        </div>

        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <h2 className="md:col-span-4 text-2xl sm:text-3xl text-[var(--text-primary)]">
            03 · Hosting &amp; Email
          </h2>
          <p className="md:col-span-8 text-base text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
            Static files are served via Cloudflare Pages, which processes standard HTTP request metadata (such as IP address and user agent) for security and delivery. Clicking an email link opens your mail client to contact{' '}
            <a href={`mailto:${siteConfig.email}`} className="editorial-link">
              {siteConfig.email}
            </a>{' '}
            via Gmail. External links (GitHub, LinkedIn, samrish.in) are governed by their respective privacy policies.
          </p>
        </div>

        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          <h2 className="md:col-span-4 text-2xl sm:text-3xl text-[var(--text-primary)]">
            04 · Your Rights
          </h2>
          <p className="md:col-span-8 text-base text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
            If you have contacted me by email and wish to request access, correction, or deletion of your correspondence (including under GDPR Art. 15–22), write to{' '}
            <a href={`mailto:${siteConfig.email}`} className="editorial-link">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </RevealSection>

      <div className="pt-10 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">
          <span>Back to home</span>
        </Link>
        <Link to="/contact" className="btn-secondary">
          <span>Contact channels</span>
        </Link>
      </div>
    </div>
  );
};
