import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../content/projects';
import { journeyMilestones } from '../content/journey';
import { basketballData } from '../content/basketball';
import { siteConfig } from '../content/siteConfig';
import { ArrowRight, ArrowLeft, Copy, Check } from 'lucide-react';
import { SystemArchitectureWorkbench } from '../components/ui/SystemArchitectureWorkbench';
import { SpotlightCard } from '../components/SpotlightCard';
import { TypingLoopText } from '../components/ui/TypingLoopText';
import { RevealSection } from '../components/ui/RevealSection';

const KEY_MILESTONES = journeyMilestones.filter((m) => m.turningPoint);

interface AchievementSlide {
  figure: string;
  label: string;
  note?: string;
  highlight?: boolean;
}

const ACHIEVEMENT_SLIDES: AchievementSlide[] = [
  {
    figure: 'samrish.in',
    label: 'First paid client launch (Next.js 15 & React 19)',
    note: 'Main highlight · Commercial delivery',
    highlight: true,
  },
  {
    figure: '05:30 AM',
    label: 'U19 basketball team captain & junior mentor',
    note: 'Main highlight · Leadership',
    highlight: true,
  },
  {
    figure: '76.40%',
    label: 'Class 12 boards on 4.5h sleep',
    note: 'Calculated using top 5 subjects',
    highlight: true,
  },
  {
    figure: 'Agent Control',
    label: 'Built Tauri v2 + Rust agent orchestration plane (v0.4.3)',
    note: 'Main highlight · Systems',
    highlight: true,
  },
  {
    figure: 'Skill Manager',
    label: 'Shipped Rust/Tauri v0.1.0 & 19-tool MCP server',
    note: 'Main highlight · Systems',
    highlight: true,
  },
  {
    figure: 'Second Brain',
    label: 'Built offline-first Kotlin Android app (v0.2.1)',
    note: 'Mobile systems',
  },
  {
    figure: '3rd Place',
    label: 'Plasana District U19 basketball tournament (2024)',
    note: 'Athletics milestone',
  },
  {
    figure: '4 Awards',
    label: 'Academic excellence honors in Class 12 pre-boards',
    note: 'Academic record',
  },
  {
    figure: 'Sikar Portal',
    label: 'Led 4-student civic web team for 1-year uptime',
    note: 'Class 9 leadership',
  },
];

const CONVICTIONS = [
  {
    index: '01',
    label: 'Class 12 boards, 76.40% (top 5 subjects)',
    quote: 'Never think you can overcome a year-long problem in a single month.',
    note: 'Balancing 3 to 4 hours of basketball with 4.5 hours of sleep taught me daily consistency beats late heroics.',
  },
  {
    index: '02',
    label: 'U19 captaincy, 05:30 AM',
    quote: 'Leadership begins 35 minutes before official practice starts.',
    note: 'Arriving early to set cones and teach fundamentals taught me that teammates follow habits, not titles.',
  },
  {
    index: '03',
    label: 'Why I build and train',
    quote: 'Family peace of mind, earned independence, and craft without shortcuts.',
    note: 'From helping my father mount fans in Sikar hostels to earning client income at samrish.in.',
  },
];

export const Home: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id ?? '');
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(
    KEY_MILESTONES[0]?.id ?? journeyMilestones[0]?.id ?? ''
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [achievementPage, setAchievementPage] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  const pageSize = 3;
  const totalPages = Math.ceil(ACHIEVEMENT_SLIDES.length / pageSize);
  const visibleAchievements = ACHIEVEMENT_SLIDES.slice(
    achievementPage * pageSize,
    achievementPage * pageSize + pageSize
  );

  React.useEffect(() => {
    if (sliderPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setAchievementPage((p) => (p + 1) % totalPages);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [sliderPaused, totalPages]);

  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? projects[0];
  const selectedMilestone =
    KEY_MILESTONES.find((m) => m.id === selectedMilestoneId) ?? KEY_MILESTONES[0];

  const handleCopyEmail = async () => {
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
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <div className="flex flex-col pb-12">
      {/* Hero Stage: Darkroom Poster + Plate 01 (fills 1440x900 fold cleanly) */}
      <section className="min-h-[760px] flex items-center py-8 border-b border-[var(--border-subtle)]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <h1
              className="hero-name-in text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(4rem, 8.6vw, 8rem)', lineHeight: 1.0 }}
            >
              Hemant
            </h1>

            <p className="text-xl sm:text-2xl text-[var(--text-secondary)] leading-relaxed max-w-[46ch] min-h-[4rem] sm:min-h-[3.75rem]">
              <TypingLoopText
                tag="span"
                prefix="Still "
                phrases={[
                  'becoming — systems builder and U19 captain from Sikar.',
                  'building honest software that ships.',
                  'learning at 05:30 AM on the court and in code.',
                  'preparing for Fall 2027 Computer Science.',
                ]}
                typedColor="var(--accent-amber)"
                typeSpeed={48}
                deleteSpeed={26}
                pause={1.8}
                reserve={false}
                className="inline"
              />
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/journey" className="btn-primary">
                <span>Read my story</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/projects" className="btn-secondary">
                <span>See what I built</span>
              </Link>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center px-3 text-base editorial-link whitespace-nowrap"
              >
                <span>GitHub</span>
              </a>
            </div>

            <dl className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 mt-1 border-t border-[var(--border-subtle)] text-sm">
              <div>
                <dt className="text-[var(--text-muted)]">Craft</dt>
                <dd className="text-[var(--text-primary)] mt-1">
                  TypeScript, React, Web Systems
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Athletics</dt>
                <dd className="text-[var(--text-primary)] mt-1">
                  Point Guard, U19 Captain
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Intake</dt>
                <dd className="text-[var(--accent-amber)] mt-1">
                  Fall 2027 CS Applicant
                </dd>
              </div>
            </dl>
          </div>

          <figure className="lg:col-span-5 flex flex-col items-center lg:items-end gap-2.5 group">
            <div className="w-full max-w-[460px] aspect-[4/4.7] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <img
                src="/hemant-portrait.webp"
                alt="Portrait of Hemant"
                width={920}
                height={1081}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-top block plate-mono"
              />
            </div>
            <figcaption className="w-full max-w-[460px] flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>Plate 01 · Sikar, Rajasthan</span>
              <span>Fall 2027 Applicant</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Monumental Hairline Achievements Slider */}
      <RevealSection className="py-12 border-b border-[var(--border-subtle)]">
        <div
          onMouseEnter={() => setSliderPaused(true)}
          onMouseLeave={() => setSliderPaused(false)}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-baseline gap-3">
              <span className="text-xs text-[var(--accent-amber)] tabular-nums">
                {String(achievementPage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
              </span>
              <span className="text-sm text-[var(--text-muted)]">
                Key achievements &amp; highlights
              </span>
            </div>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setAchievementPage(i)}
                  aria-label={`Show achievement group ${i + 1}`}
                  className={`min-h-[44px] min-w-[44px] px-3 border text-xs tabular-nums transition-colors cursor-pointer ${
                    achievementPage === i
                      ? 'border-[var(--accent-amber)] bg-[var(--accent-amber)] text-[var(--text-on-accent)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-amber)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  0{i + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAchievementPage((p) => (p - 1 + totalPages) % totalPages)}
                aria-label="Previous achievements"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-colors cursor-pointer"
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setAchievementPage((p) => (p + 1) % totalPages)}
                aria-label="Next achievements"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)] transition-colors cursor-pointer"
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            {visibleAchievements.map((item) => (
              <div
                key={item.figure}
                className={`py-5 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 ${
                  item.highlight ? 'border-l-2 border-l-[var(--accent-amber)] md:border-l-0' : ''
                }`}
              >
                <p
                  className={`figure-display tabular-nums ${
                    item.highlight ? 'text-[var(--accent-amber)]' : 'text-[var(--text-primary)]'
                  }`}
                  style={{ fontSize: 'clamp(3.25rem, 6vw, 5.5rem)', lineHeight: 1.0 }}
                >
                  {item.figure}
                </p>
                <p className="mt-2 text-sm text-[var(--text-primary)]">{item.label}</p>
                {item.note && (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{item.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Section 1: Selected Work, Live Workbench & Product Plates */}
      <RevealSection id="selected-architecture" className="pt-28 pb-24 border-b border-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2
            className="text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.25rem)', lineHeight: 1.02 }}
          >
            Real builds, honest architecture.
          </h2>
          <Link
            to="/projects"
            className="min-h-[44px] py-2 inline-flex items-center text-sm text-[var(--text-secondary)] hover:text-[var(--accent-amber)] transition-colors shrink-0 whitespace-nowrap editorial-link"
          >
            <span>Explore all {projects.length} builds</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4 flex flex-col divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {projects.map((proj, idx) => {
              const active = proj.id === selectedProject?.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`min-h-[52px] w-full py-3.5 px-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-l-2 border-l-[var(--accent-amber)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]'
                    }`}
                >
                  <span className="text-base truncate">
                    <span className="text-[var(--accent-amber)] mr-3 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {proj.title}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] shrink-0 tabular-nums">
                    {proj.period}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            {selectedProject && (
              <SystemArchitectureWorkbench
                project={selectedProject}
                headingLevel="h3"
                showCapture={false}
              />
            )}

            {selectedProject?.id === 'samrish-client-site' && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
                <figure className="md:col-span-8 group flex flex-col gap-2">
                  <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] aspect-[16/10]">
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
                  <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] aspect-[9/14] md:aspect-auto md:h-full">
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
        </div>
      </RevealSection>

      {/* Section 2: Convictions & Discipline (Grained Darkroom Well) */}
      <RevealSection className="mt-28 well-grained border border-[var(--border-subtle)] px-6 sm:px-10 lg:px-12 py-14 sm:py-16">
        <h2
          className="text-[var(--text-primary)] mb-10"
          style={{ fontSize: 'clamp(3rem, 6vw, 5.25rem)', lineHeight: 1.02 }}
        >
          Where the discipline comes from.
        </h2>

        <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
          {CONVICTIONS.map((item) => (
            <SpotlightCard
              key={item.label}
              className="border-0 bg-transparent px-0 py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-3 flex items-baseline gap-3">
                <span className="text-xs text-[var(--accent-amber)] tabular-nums">{item.index}</span>
                <span className="text-sm text-[var(--text-muted)] tabular-nums">{item.label}</span>
              </div>
              <blockquote className="md:col-span-5 text-2xl sm:text-3xl leading-tight text-[var(--text-primary)]">
                “{item.quote}”
              </blockquote>
              <p className="md:col-span-4 text-base text-[var(--text-secondary)] leading-relaxed">
                {item.note}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </RevealSection>

      {/* Section 3: Turning Points Contact Strip */}
      <RevealSection className="pt-28 pb-24 border-b border-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2
            className="text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.25rem)', lineHeight: 1.02 }}
          >
            Honest chapters, missteps included.
          </h2>
          <Link
            to="/journey"
            className="min-h-[44px] py-2 inline-flex items-center text-sm text-[var(--text-secondary)] hover:text-[var(--accent-amber)] transition-colors shrink-0 whitespace-nowrap editorial-link"
          >
            <span>Full timeline ({journeyMilestones.length})</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 border border-[var(--border-subtle)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)] mb-8">
          {KEY_MILESTONES.map((m, idx) => {
            const active = m.id === selectedMilestone?.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMilestoneId(m.id)}
                className={`h-[48px] px-4 text-left transition-colors cursor-pointer flex items-center gap-3 ${active
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-t-2 border-t-[var(--accent-amber)]'
                  : 'bg-transparent text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
              >
                <span
                  className={`figure-display text-xl tabular-nums shrink-0 ${active ? 'text-[var(--accent-amber)]' : 'text-[var(--text-muted)]'
                    }`}
                >
                  0{idx + 1}
                </span>
                <span className="text-sm text-current truncate">{m.era}</span>
              </button>
            );
          })}
        </div>

        {selectedMilestone && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[var(--border-subtle)]">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="text-sm text-[var(--accent-amber)] tabular-nums">
                {selectedMilestone.yearOrGrade}
              </span>
              <h3 className="text-3xl sm:text-4xl text-[var(--text-primary)]">
                {selectedMilestone.title}
              </h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
                {selectedMilestone.whatHappened}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-8 flex flex-col gap-3">
              <span className="text-sm text-[var(--accent-amber)]">What stuck with me</span>
              <p className="text-base text-[var(--text-primary)] leading-relaxed max-w-[50ch]">
                {selectedMilestone.whatILearned}
              </p>
            </div>
          </div>
        )}
      </RevealSection>

      {/* Section 4: Athletics Ledger */}
      <RevealSection className="pt-28 pb-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2
              className="text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.25rem)', lineHeight: 1.02 }}
            >
              {basketballData.headline}
            </h2>
            <p className="mt-4 text-lg text-[var(--text-secondary)] leading-relaxed max-w-[56ch]">
              {basketballData.subheadline}
            </p>
          </div>
          <Link to="/basketball" className="btn-secondary self-start lg:self-end shrink-0">
            <span>Read court story</span>
          </Link>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 border-y border-[var(--border-subtle)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] text-sm">
          <div className="py-5 sm:pr-6">
            <dt className="text-[var(--text-muted)]">Role</dt>
            <dd className="text-[var(--text-primary)] mt-1 text-base">U19 Team Captain</dd>
          </div>
          <div className="py-5 sm:px-6">
            <dt className="text-[var(--text-muted)]">Position</dt>
            <dd className="text-[var(--text-primary)] mt-1 text-base">Point Guard / Center</dd>
          </div>
          <div className="py-5 sm:px-6">
            <dt className="text-[var(--text-muted)]">Milestone</dt>
            <dd className="text-[var(--text-primary)] mt-1 text-base tabular-nums">
              3rd, Plasana District
            </dd>
          </div>
          <div className="py-5 sm:pl-6">
            <dt className="text-[var(--text-muted)]">Habit</dt>
            <dd className="text-[var(--accent-amber)] mt-1 text-base tabular-nums">
              30m early + mentoring
            </dd>
          </div>
        </dl>
      </RevealSection>

      {/* Section 5: Direct Invitation (Grained Darkroom Mast) */}
      <RevealSection className="well-grained border border-[var(--border-strong)] px-6 sm:px-10 lg:px-12 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2
            className="text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(2.75rem, 5vw, 4.25rem)', lineHeight: 1.02 }}
          >
            Preparing for Fall 2027 Computer Science.
          </h2>
          <p className="mt-3 text-lg text-[var(--text-secondary)]">
            If you are an admissions reader, engineer, coach, or founder, my inbox is open.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
          <button type="button" onClick={handleCopyEmail} className="btn-primary">
            {copiedEmail ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            <span>{copiedEmail ? 'Email copied' : 'Copy email address'}</span>
          </button>
          <Link to="/contact" className="btn-secondary">
            <span>All contact channels</span>
          </Link>
        </div>
      </RevealSection>
    </div>
  );
};
