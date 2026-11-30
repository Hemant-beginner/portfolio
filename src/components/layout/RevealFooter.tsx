import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../content/siteConfig';
import { useTheme } from '../../context/ThemeContext';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';

interface InkRevealCanvasProps {
  src: string;
  opacity?: number;
  className?: string;
}

const InkRevealCanvas: React.FC<InkRevealCanvasProps> = ({
  src,
  opacity = 1,
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let frameId = 0;
    let imgReady = false;
    let started = false;
    let lastProgress = 0;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    const size = () => {
      const r = host.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(r.width));
      const nextH = Math.max(1, Math.round(r.height));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        return true;
      }
      return false;
    };

    const drawCover = (targetCtx: CanvasRenderingContext2D, w: number, h: number) => {
      const iw = img.naturalWidth || w;
      const ih = img.naturalHeight || h;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      targetCtx.drawImage(img, dx, dy, dw, dh);
    };

    const renderFrame = (progress: number) => {
      if (!imgReady) return;
      lastProgress = progress;
      const w = canvas.width;
      const h = canvas.height;
      if (w < 2 || h < 2) return;

      ctx.clearRect(0, 0, w, h);
      if (progress <= 0) return;

      ctx.save();
      ctx.globalAlpha = opacity * Math.min(1, progress * 1.15);
      drawCover(ctx, w, h);
      ctx.restore();
    };

    const startReveal = () => {
      if (cancelled || !imgReady || started) return;
      started = true;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        renderFrame(1);
        return;
      }
      const startTime = performance.now();
      const duration = 900;
      const tick = (now: number) => {
        if (cancelled) return;
        const p = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        renderFrame(eased);
        if (p < 1) frameId = requestAnimationFrame(tick);
      };
      frameId = requestAnimationFrame(tick);
    };

    const checkVisible = () => {
      const r = host.getBoundingClientRect();
      if (r.top < window.innerHeight + 120 && r.bottom > -120) {
        startReveal();
      }
    };

    img.onload = () => {
      if (cancelled) return;
      imgReady = true;
      size();
      checkVisible();
    };

    if (img.complete && img.naturalWidth > 0) {
      imgReady = true;
      size();
      checkVisible();
    }

    const ro = new ResizeObserver(() => {
      const changed = size();
      if (changed && imgReady && lastProgress > 0) {
        renderFrame(lastProgress);
      }
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startReveal();
          io.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(host);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      ro.disconnect();
      io.disconnect();
    };
  }, [src, opacity]);

  return (
    <div ref={hostRef} className={className}>
      <canvas ref={canvasRef} aria-hidden="true" className="w-full h-full block" />
    </div>
  );
};

const EXPLORE_LINKS = [
  { to: '/', label: 'Overview' },
  { to: '/projects', label: 'Selected Projects' },
  { to: '/journey', label: 'Journey' },
  { to: '/about', label: 'About' },
  { to: '/basketball', label: 'Athletics' },
  { to: '/contact', label: 'Contact' },
];

export const RevealFooter: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] text-[var(--text-primary)]"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* 1. Subtle Architectural Dot-Matrix */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(var(--footer-dots) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* 3. InkReveal Mountain Panorama */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          filter: isDark ? 'brightness(0.84) contrast(1.06)' : 'brightness(1.0) contrast(0.95)',
        }}
        aria-hidden="true"
      >
        <InkRevealCanvas
          src="/footer_panorama.webp"
          opacity={isDark ? 0.78 : 0.42}
          className="w-full h-full"
        />
      </div>

      {/* 4. Contrast Scrim for WCAG AA Readability */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: 'var(--footer-scrim)' }}
        aria-hidden="true"
      />

      {/* 5. Footer Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-10 flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="text-4xl sm:text-5xl text-[var(--text-primary)]">
              Still becoming.
            </h2>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-[48ch]">
              Built with evidence, discipline, and honest systems engineering for Fall 2027 Computer Science admissions.
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Sikar, Rajasthan, India (UTC+5:30)
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2">
              Explore
            </h3>
            <ul className="flex flex-col gap-1">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center text-sm text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-2">
              Channels
            </h3>
            <ul className="flex flex-col gap-1">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="min-h-[44px] inline-flex items-center gap-2.5 text-sm text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2.5 text-sm text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
                >
                  <GithubIcon size={15} />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2.5 text-sm text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
                >
                  <LinkedinIcon size={15} />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://samrish.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center text-sm text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors"
                >
                  samrish.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center gap-4">
            <span>2026 Hemant Choudhary, Admissions and Systems Engineering Portfolio</span>
            <Link
              to="/privacy"
              className="min-h-[44px] inline-flex items-center underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-amber)] transition-colors"
            >
              Privacy Notice
            </Link>
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] px-3 -mx-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
