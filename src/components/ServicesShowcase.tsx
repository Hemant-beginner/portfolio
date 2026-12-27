import { useEffect, useRef, useState } from "react";
import { contact } from "../data/profile";

const SWARM_SITES = [
  { name: "Samrish", slug: "samrish", image: "/projects/samrish.png", domain: "samrish.in" },
  {
    name: "Meet India Journeys",
    slug: "meet-india-journeys",
    image: "/projects/meet-india-journeys.png",
    domain: "meetindiajourneys.com"
  }
];

const AGENTS = [
  { name: "ORION", color: "#19edff", action: "inspect <header>" },
  { name: "VEGA", color: "#ff36c8", action: "paint <hero>" },
  { name: "NOVA", color: "#c4ff32", action: "verify <cta>" }
];

export default function ServicesShowcase({
  onOpenProject
}: {
  onOpenProject: (slug: string) => void;
}) {
  const swarmCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [siteIdx, setSiteIdx] = useState(0);
  const [swarmPaused, setSwarmPaused] = useState(false);
  const [rebuildTick, setRebuildTick] = useState(0);
  const [horizon, setHorizon] = useState(5);
  const [simSeed, setSimSeed] = useState(1);

  const currentSite = SWARM_SITES[siteIdx];

  // Clean full-bleed browser viewport with smooth laser build-scan & 3 sleek inspect cursors
  useEffect(() => {
    const canvas = swarmCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 800;
    const H = 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const siteImg = new Image();
    siteImg.src = currentSite.image;

    const trails: { x: number; y: number }[][] = AGENTS.map(() => []);
    let t = 0;
    let raf = 0;

    const targets = [
      { x: 110, y: 54, w: 580, h: 40, label: "<header>" },
      { x: 80, y: 120, w: 460, h: 168, label: "<hero>" },
      { x: 140, y: 332, w: 340, h: 94, label: "<cta>" }
    ];

    const draw = () => {
      if (!swarmPaused) t += 0.018;
      ctx.clearRect(0, 0, W, H);

      // Clean dark browser chrome
      ctx.fillStyle = "#080b10";
      ctx.fillRect(0, 0, W, H);

      // Top bar
      ctx.fillStyle = "#0f141c";
      ctx.fillRect(0, 0, W, 38);
      ["#ff5f57", "#febc2e", "#28c840"].forEach((c, idx) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(20 + idx * 15, 19, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // URL pill
      ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
      ctx.beginPath();
      ctx.roundRect(210, 9, 380, 20, 10);
      ctx.fill();
      ctx.fillStyle = "#a8b8ca";
      ctx.font = "500 10.5px 'IBM Plex Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`https://${currentSite.domain}`, 400, 22.5);
      ctx.textAlign = "left";

      // Live badge
      ctx.fillStyle = "rgba(196, 255, 50, 0.14)";
      ctx.beginPath();
      ctx.roundRect(692, 9, 88, 20, 10);
      ctx.fill();
      ctx.fillStyle = "#c4ff32";
      ctx.font = "700 9.5px 'IBM Plex Mono', monospace";
      ctx.fillText("● LIVE BUILD", 703, 22.5);

      const viewX = 14;
      const viewY = 46;
      const viewW = W - 28;
      const viewH = H - 60;
      const scanProgress = (t * 0.22) % 1;
      const scanY = viewY + scanProgress * viewH;

      // Full-bleed website screenshot (dimmed blueprint below scanline, crisp full-color above)
      if (siteImg.complete && siteImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(viewX, viewY, viewW, viewH, 10);
        ctx.clip();

        // Dimmed base
        ctx.globalAlpha = 0.28;
        ctx.drawImage(siteImg, viewX, viewY, viewW, viewH);

        // Crisp revealed region above scanline
        ctx.beginPath();
        ctx.rect(viewX, viewY, viewW, Math.max(0, scanY - viewY));
        ctx.clip();
        ctx.globalAlpha = 0.96;
        ctx.drawImage(siteImg, viewX, viewY, viewW, viewH);
        ctx.restore();

        // Soft glowing scanline
        const beamGrad = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 2);
        beamGrad.addColorStop(0, "rgba(196, 255, 50, 0)");
        beamGrad.addColorStop(1, "rgba(196, 255, 50, 0.38)");
        ctx.fillStyle = beamGrad;
        ctx.fillRect(viewX, scanY - 24, viewW, 24);
        ctx.strokeStyle = "rgba(196, 255, 50, 0.85)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(viewX, scanY);
        ctx.lineTo(viewX + viewW, scanY);
        ctx.stroke();
      }

      // Subtle DOM inspect outlines & 3 sleek cursors
      AGENTS.forEach((ag, i) => {
        const tgt = targets[i];
        const px = tgt.x + tgt.w * 0.5 + Math.cos(t * 1.3 + i * 2.1) * 58;
        const py = tgt.y + tgt.h * 0.5 + Math.sin(t * 1.6 + i * 1.9) * 20;

        // Soft dashed inspect box
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = `${ag.color}66`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(tgt.x, tgt.y, tgt.w, tgt.h, 6);
        ctx.stroke();
        ctx.restore();

        const tr = trails[i];
        tr.push({ x: px, y: py });
        if (tr.length > 9) tr.shift();
        if (tr.length > 1) {
          ctx.beginPath();
          tr.forEach((pt, k) => {
            if (k === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.strokeStyle = `${ag.color}66`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        ctx.fillStyle = ag.color;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + 8, py + 4);
        ctx.lineTo(px + 3, py + 9);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.roundRect(px + 8, py + 7, 50, 15, 5);
        ctx.fill();
        ctx.fillStyle = "#081018";
        ctx.font = "700 8.5px 'IBM Plex Mono', monospace";
        ctx.fillText(ag.name, px + 13, py + 17.5);
      });

      // Compact frosted-glass SWARM / CTRL card at bottom-right
      const progressCount = Math.min(15, Math.max(1, Math.round(scanProgress * 15)));
      ctx.save();
      ctx.translate(566, 368);
      ctx.shadowBlur = 18;
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.fillStyle = "rgba(10, 16, 26, 0.88)";
      ctx.strokeStyle = "rgba(196, 255, 50, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(0, 0, 208, 126, 10);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = "#e8f1fc";
      ctx.font = "700 12.5px 'IBM Plex Mono', monospace";
      ctx.fillText("SWARM / CTRL", 12, 22);
      ctx.fillStyle = "#c4ff32";
      ctx.font = "600 11px 'IBM Plex Mono', monospace";
      ctx.fillText(`${progressCount}/15`, 166, 22);

      ctx.fillStyle = "#1c2a3a";
      ctx.fillRect(12, 31, 184, 3);
      ctx.fillStyle = "#c4ff32";
      ctx.fillRect(12, 31, (184 * progressCount) / 15, 3);

      AGENTS.forEach((ag, i) => {
        const ry = 52 + i * 20;
        ctx.fillStyle = ag.color;
        ctx.fillRect(12, ry - 7, 6, 6);
        ctx.fillStyle = "#9eb5ce";
        ctx.font = "600 10px 'IBM Plex Mono', monospace";
        ctx.fillText(ag.name, 24, ry);
        ctx.fillStyle = "#e4efff";
        ctx.fillText(ag.action, 72, ry);
      });
      ctx.restore();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [currentSite.domain, currentSite.image, swarmPaused, rebuildTick]);

  const nodes = Array.from({ length: horizon + 2 }, (_, i) => {
    const val = 32 + ((i * 21 + simSeed * 15) % 56);
    const x = 448 + (i / (horizon + 1)) * 304;
    const y = 304 - val * 1.4;
    return { x, y, val };
  });
  const chartPoints = nodes.map((n) => `${n.x},${n.y}`).join(" ");
  const areaPoints = `448,318 ${chartPoints} 752,318`;
  const totalForecast = Math.round((nodes.reduce((acc, n) => acc + n.val, 0) / nodes.length) * 2.6);

  return (
    <section id="services" className="services-band" aria-labelledby="services-heading">
      <div className="wrap">
        <div className="section-head">
          <div className="section-title-group">
            <span className="note" aria-hidden="true">
              What I build
            </span>
            <h2 id="services-heading" className="section-h2">
              What I Build<span>.</span>
            </h2>
          </div>
        </div>

        {/* 01 / WEB & INTERFACE DESIGN */}
        <div className="service-block" style={{ ["--tint" as string]: "#c4ff32" }}>
          <div className="service-copy">
            <span className="meta" style={{ color: "var(--acid)" }}>
              01 / WEB &amp; INTERFACE DESIGN
            </span>
            <h3>Custom responsive websites.</h3>
            <p>
              From client sites like Samrish and the Meet India Journeys redesign to calm product
              interfaces like Life OS — I build clear, fast, mobile-first pages with HTML, CSS,
              JavaScript, and React.
            </p>
            <div className="service-actions">
              <a href={contact.rows[0].href} className="btn-lime">
                Get in touch
              </a>
              <button
                type="button"
                className="btn-outline"
                onClick={() => onOpenProject(currentSite.slug)}
              >
                View project <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          <div className="service-demo">
            <button
              type="button"
              className="web-stage"
              onClick={() => setSiteIdx((i) => (i + 1) % SWARM_SITES.length)}
              aria-label="Cycle previewed website"
            >
              <canvas ref={swarmCanvasRef} className="workshop" />
            </button>
            <div className="stage-controls-bar">
              <button
                type="button"
                className="stage-ctrl-btn"
                onClick={() => setSiteIdx((i) => (i - 1 + SWARM_SITES.length) % SWARM_SITES.length)}
              >
                ← {currentSite.name} →
              </button>
              <div style={{ display: "inline-flex", gap: 8 }}>
                <button
                  type="button"
                  className="stage-ctrl-btn"
                  onClick={() => setSwarmPaused((p) => !p)}
                >
                  {swarmPaused ? "Resume swarm" : "Pause swarm"}
                </button>
                <button
                  type="button"
                  className="stage-ctrl-btn"
                  onClick={() => setRebuildTick((t) => t + 1)}
                >
                  Rebuild
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 02 / AI-ASSISTED SYSTEMS & TOOLS */}
        <div className="service-block reverse" style={{ ["--tint" as string]: "#c29cff" }}>
          <div className="service-demo">
            <svg
              className="bot-stage"
              viewBox="0 0 800 520"
              role="img"
              aria-label="3D-styled AI robot and holographic forecast"
            >
              <defs>
                <radialGradient id="ceramic" cx="36%" cy="24%" r="74%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="28%" stopColor="#eef2f9" />
                  <stop offset="64%" stopColor="#a7b2c7" />
                  <stop offset="90%" stopColor="#566078" />
                  <stop offset="100%" stopColor="#c7d0e6" />
                </radialGradient>
                <linearGradient id="titanium" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7a849c" />
                  <stop offset="25%" stopColor="#f8faff" />
                  <stop offset="52%" stopColor="#8591a8" />
                  <stop offset="76%" stopColor="#262b3d" />
                  <stop offset="100%" stopColor="#ced7f2" />
                </linearGradient>
                <linearGradient id="obsidian" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1b2036" />
                  <stop offset="50%" stopColor="#090b16" />
                  <stop offset="100%" stopColor="#181c2e" />
                </linearGradient>
                <linearGradient id="visor-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
                  <stop offset="45%" stopColor="#c29cff" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="holo-cone" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c29cff" stopOpacity="0.35" />
                  <stop offset="60%" stopColor="#a26bff" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#c29cff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="chart-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#c29cff" stopOpacity="0.36" />
                  <stop offset="100%" stopColor="#c29cff" stopOpacity="0" />
                </linearGradient>
                <filter id="glow-soft" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="5" />
                </filter>
              </defs>

              {/* Volumetric floor pad */}
              <g transform="translate(205 462) scale(1 0.2)">
                <circle r="154" fill="none" stroke="#c29cff33" strokeWidth="1.5" strokeDasharray="2 7" />
                <circle r="118" fill="none" stroke="#c29cff55" strokeWidth="1.5" />
                <circle r="76" fill="#a886ff44" filter="url(#glow-soft)" />
              </g>

              <g className="prediction-robot">
                {/* Left waving arm */}
                <g className="robot-arm">
                  <circle cx="144" cy="272" r="14" fill="url(#titanium)" />
                  <path
                    d="M140 278 C110 296 100 326 112 352"
                    fill="none"
                    stroke="url(#ceramic)"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <circle cx="112" cy="354" r="11" fill="url(#titanium)" />
                </g>

                {/* Hover thruster ring */}
                <ellipse cx="205" cy="378" rx="34" ry="9" fill="#171b2b" stroke="url(#titanium)" strokeWidth="1.8" />
                <ellipse cx="205" cy="388" rx="28" ry="7" fill="#c29cff99" filter="url(#glow-soft)" />

                {/* Sculpted Torso */}
                <path
                  d="M146 250 C146 226 264 226 264 250 L250 360 C244 376 166 376 160 360 Z"
                  fill="url(#ceramic)"
                  stroke="url(#titanium)"
                  strokeWidth="2"
                />
                {/* Chest core */}
                <circle cx="205" cy="296" r="23" fill="url(#titanium)" />
                <circle cx="205" cy="296" r="18" fill="url(#obsidian)" />
                <circle cx="205" cy="296" r="10" fill="#c29cff33" filter="url(#glow-soft)" />
                <path d="M199 288 V304 M211 288 V304 M199 296 H211" stroke="#e9dcff" strokeWidth="2.8" strokeLinecap="round" />

                {/* Articulated projector arm */}
                <circle cx="264" cy="272" r="14" fill="url(#titanium)" />
                <path
                  d="M268 274 L334 302 L404 322"
                  fill="none"
                  stroke="url(#ceramic)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="334" cy="302" r="11" fill="url(#titanium)" />
                <ellipse cx="432" cy="326" rx="28" ry="7" fill="url(#obsidian)" stroke="#c29cff" strokeWidth="1.8" />
                <ellipse cx="432" cy="324" rx="18" ry="3.5" fill="#f3e8ff" filter="url(#glow-soft)" />

                {/* Neck */}
                <rect x="191" y="216" width="28" height="20" rx="7" fill="#171b2b" />

                {/* Head + Curved Obsidian Visor */}
                <g className="robot-head">
                  <g transform="translate(152 76) rotate(-14)">
                    <line x1="0" y1="0" x2="0" y2="30" stroke="url(#titanium)" strokeWidth="5" strokeLinecap="round" />
                    <circle cx="0" cy="-4" r="7" fill="#c29cff" filter="url(#glow-soft)" />
                    <circle cx="0" cy="-4" r="4" fill="#ffffff" />
                  </g>

                  <rect x="115" y="138" width="13" height="36" rx="6.5" fill="url(#titanium)" />
                  <rect x="282" y="138" width="13" height="36" rx="6.5" fill="url(#titanium)" />

                  <rect x="126" y="94" width="158" height="124" rx="54" fill="url(#ceramic)" stroke="url(#titanium)" strokeWidth="2.8" />
                  <rect x="139" y="110" width="132" height="90" rx="38" fill="url(#obsidian)" stroke="#3e4663" strokeWidth="1.5" />
                  <path
                    d="M150 116 H254 C264 116 266 136 250 142 C210 154 176 132 146 140 C142 124 144 116 150 116 Z"
                    fill="url(#visor-sheen)"
                  />

                  <g className="bot-eyes">
                    <ellipse cx="179" cy="154" rx="10.5" ry="14.5" fill="#c29cff" filter="url(#glow-soft)" />
                    <ellipse cx="179" cy="154" rx="8.5" ry="12" fill="#f7f0ff" />
                    <circle cx="182" cy="150" r="3.2" fill="#ffffff" />
                    <ellipse cx="231" cy="154" rx="10.5" ry="14.5" fill="#c29cff" filter="url(#glow-soft)" />
                    <ellipse cx="231" cy="154" rx="8.5" ry="12" fill="#f7f0ff" />
                    <circle cx="234" cy="150" r="3.2" fill="#ffffff" />
                  </g>
                  <path d="M192 178 Q205 186 218 178" fill="none" stroke="#d8bfff" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              </g>

              {/* Frosted Holographic Projection Panel */}
              <polygon points="432,326 426,96 774,96 774,332" fill="url(#holo-cone)" opacity="0.22" />
              <rect x="426" y="96" width="348" height="236" rx="16" fill="#120d1ecc" stroke="#c29cff44" strokeWidth="1.2" />
              <text x="448" y="126" fill="#c29cff" fontFamily="'IBM Plex Mono', monospace" fontSize="11" letterSpacing="1.6">
                SAMPLE FORECAST
              </text>
              <text x="448" y="166" fill="#ffffff" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="38">
                {totalForecast}
              </text>
              <text x="530" y="164" fill="#c8bfd8" fontFamily="Space Grotesk, sans-serif" fontSize="19">
                signals
              </text>

              {[198, 240, 282].map((gy) => (
                <line
                  key={gy}
                  x1="448"
                  y1={gy}
                  x2="752"
                  y2={gy}
                  stroke="#c29cff28"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              ))}

              <polygon points={areaPoints} fill="url(#chart-fill)" />
              <polyline
                fill="none"
                stroke="#d6bdff"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={chartPoints}
              />
              {nodes.map((n, idx) => (
                <g key={idx}>
                  <circle cx={n.x} cy={n.y} r="7" fill="#c29cff55" filter="url(#glow-soft)" />
                  <circle cx={n.x} cy={n.y} r="3.5" fill="#ffffff" stroke="#c29cff" strokeWidth="2" />
                </g>
              ))}
            </svg>

            <div className="stage-controls-bar">
              <label style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 12 }}>
                <span className="meta">{horizon} steps ahead</span>
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={horizon}
                  onChange={(e) => setHorizon(Number(e.target.value))}
                  style={{ accentColor: "#c29cff" }}
                />
              </label>
              <button
                type="button"
                className="stage-ctrl-btn"
                onClick={() => setSimSeed((s) => s + 1)}
              >
                Predict again
              </button>
            </div>
          </div>

          <div className="service-copy">
            <span className="meta" style={{ color: "var(--lavender)" }}>
              02 / AI-ASSISTED SYSTEMS &amp; TOOLS
            </span>
            <h3>Human-in-the-loop AI apps.</h3>
            <p>
              I prototype practical tools like SeeBack (on-device screenshot search), Skill Manager,
              and Agent Control — local-first software with clear human approval gates and zero
              unnecessary noise.
            </p>
            <div className="service-actions">
              <a href={contact.rows[0].href} className="btn-lavender">
                Get in touch
              </a>
              <button
                type="button"
                className="btn-outline"
                onClick={() => onOpenProject("seeback")}
              >
                View SeeBack <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
