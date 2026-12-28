import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { contact } from "../data/profile";

type GrainDot = {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  lum: number;
  isPeriod: boolean;
};

export default function ContactFooter() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copied, setCopied] = useState(false);
  const pointer = useRef({ x: -999, y: -999, active: false });

  const emailRow = contact.rows[0];
  const githubRow = contact.rows[1];

  // Unified halftone dot-matrix canvas:
  // - Larger crisp beads for "LET'S TALK."
  // - Way smaller, razor-sharp particles for the email address
  // - Scroll-in particle assembly + radial bulge/ripple distortion on cursor pass
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: GrainDot[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let assembled = false;

    const sampleBand = (
      drawFn: (octx: CanvasRenderingContext2D) => void,
      yStart: number,
      yEnd: number,
      step: number,
      radiusScale: number
    ) => {
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.fillStyle = "#000000";
      octx.fillRect(0, 0, w, h);
      drawFn(octx);

      const img = octx.getImageData(0, 0, w, h).data;
      for (let y = Math.max(2, yStart); y < Math.min(h - 2, yEnd); y += step) {
        for (let x = 2; x < w - 2; x += step) {
          const idx = (Math.floor(y) * w + Math.floor(x)) * 4;
          const rVal = img[idx];
          const gVal = img[idx + 1];
          const bVal = img[idx + 2];
          const lum = (rVal + gVal + bVal) / (3 * 255);
          if (lum < 0.16) continue;
          const isPeriod = gVal > 200 && bVal < 120;
          const scatterY = assembled ? y : y + (Math.random() - 0.5) * 160;
          const scatterX = assembled ? x : x + (Math.random() - 0.5) * 100;
          dots.push({
            hx: x,
            hy: y,
            x: scatterX,
            y: scatterY,
            vx: 0,
            vy: 0,
            r: step * radiusScale * Math.min(1, lum * 1.15),
            lum,
            isPeriod
          });
        }
      }
    };

    const buildDots = () => {
      w = canvas.clientWidth || 900;
      h = canvas.clientHeight || 260;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const splitY = Math.round(h * 0.58);

      // 1. "LET'S TALK." with larger crisp halftone beads
      const titleStep = Math.max(4, Math.round(w / 165));
      sampleBand(
        (octx) => {
          const titleSize = Math.min(h * 0.45, w * 0.14);
          octx.fillStyle = "#ffffff";
          octx.font = `800 ${titleSize}px Poppins, sans-serif`;
          octx.textBaseline = "middle";
          const titleY = h * 0.32;
          octx.fillText("LET'S TALK", 6, titleY);

          const textWidth = octx.measureText("LET'S TALK").width;
          const sq = Math.max(12, Math.round(titleSize * 0.18));
          octx.fillStyle = "#c4ff32";
          octx.fillRect(Math.min(w - sq - 6, textWidth + 14), titleY + titleSize * 0.18, sq, sq);
        },
        0,
        splitY,
        titleStep,
        0.43
      );

      // 2. Email address with fine, small particles for razor-sharp readability
      const emailStep = Math.max(2, Math.round(w / 390));
      sampleBand(
        (octx) => {
          const emailSize = Math.min(h * 0.16, w * 0.041);
          octx.fillStyle = "#f2f4f0";
          octx.font = `700 ${emailSize}px Poppins, sans-serif`;
          octx.textBaseline = "middle";
          octx.fillText(emailRow.value, 6, h * 0.78);
        },
        splitY,
        h,
        emailStep,
        0.46
      );

      assembled = true;
    };

    buildDots();
    window.addEventListener("resize", buildDots);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          for (const d of dots) {
            d.y = d.hy + (Math.random() - 0.5) * 140;
            d.x = d.hx + (Math.random() - 0.5) * 70;
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(canvas);

    const bumpRadius = 86;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      const ptr = pointer.current;

      for (const d of dots) {
        if (ptr.active) {
          const dx = d.x - ptr.x;
          const dy = d.y - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < bumpRadius && dist > 0.5) {
            const falloff = Math.pow(1 - dist / bumpRadius, 1.5);
            d.vx += (dx / dist) * falloff * 12;
            d.vy += (dy / dist) * falloff * 12 - falloff * 3.5;
          }
        }

        d.vx += (d.hx - d.x) * 0.15;
        d.vy += (d.hy - d.y) * 0.15;
        d.vx *= 0.76;
        d.vy *= 0.76;
        d.x += d.vx;
        d.y += d.vy;

        const disp = Math.hypot(d.x - d.hx, d.y - d.hy);
        const popScale = 1 + Math.min(0.6, disp * 0.025);
        ctx.fillStyle = d.isPeriod
          ? "#c4ff32"
          : `rgba(250, 250, 250, ${(0.58 + d.lum * 0.42).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * popScale, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", buildDots);
      io.disconnect();
    };
  }, [emailRow.value]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailRow.value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="contact-footer" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="contact-type">
          <span className="note" aria-hidden="true">
            Contact
          </span>
          <h2 id="contact-heading" className="sr-only" style={{ position: "absolute", left: -9999 }}>
            Let&apos;s talk
          </h2>

          <div className="caliper-wrap">
            <span className="caliper-tag" aria-hidden="true">
              93px
            </span>
            <canvas
              ref={canvasRef}
              className="particle-canvas-title"
              style={{ height: "clamp(140px, 24vw, 270px)", maxWidth: 1080 }}
              aria-label={`LET'S TALK. ${emailRow.value}`}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                pointer.current = {
                  x: e.clientX - r.left,
                  y: e.clientY - r.top,
                  active: true
                };
              }}
              onPointerLeave={() => {
                pointer.current.active = false;
              }}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                if (e.clientY - r.top > r.height * 0.6) {
                  window.location.href = emailRow.href;
                }
              }}
            />
          </div>

          <div className="contact-email-row">
            <a href={emailRow.href} className="btn-outline" style={{ height: 42 }}>
              Email {emailRow.value} ↗
            </a>
            <button type="button" className="copy-btn" onClick={copyEmail}>
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="footer-end">
          <div className="footer-links">
            <a href={githubRow.href} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={emailRow.href}>Email</a>
            <Link to="/story" style={{ color: "var(--acid)" }}>
              3D Story (in progress) →
            </Link>
          </div>

          <span>© 2026 Hemant · Still becoming.</span>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
