import { useEffect, useRef, useState } from "react";
import { education, profile, skillGroups } from "../data/profile";

const STOPS = [
  { id: "about", label: "About", note: "Hello!", title: "About me." },
  { id: "code", label: "Code", note: "On court & code", title: "Basketball & Code." },
  { id: "toolkit", label: "Toolkit", note: "My toolkit", title: "Skills." },
  { id: "academics", label: "Academics", note: "Studies", title: "Academics." },
  { id: "events", label: "Events", note: "Building", title: "Hackathons & Certs." },
  { id: "next", label: "Next", note: "Next step", title: "Leadership & Next." }
] as const;

type DotParticle = {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  lum: number;
  limeBlend: number;
};

export default function AboutJourney() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const terrainRef = useRef<HTMLCanvasElement | null>(null);
  const portraitRef = useRef<HTMLCanvasElement | null>(null);
  const [stopIndex, setStopIndex] = useState(0);
  const scrollProgressRef = useRef(0);
  const portraitPointer = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const onScroll = () => {
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      scrollProgressRef.current = raw;
      const idx = Math.min(STOPS.length - 1, Math.floor(raw * STOPS.length));
      setStopIndex(idx);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 3D tunnel + two-line winding road + 6 glowing checkpoint circle rings
  useEffect(() => {
    const canvas = terrainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    let smoothProg = scrollProgressRef.current;
    const draw = () => {
      tick += 0.015;
      // Smooth ~0.7s damped camera glide along the winding tunnel
      smoothProg += (scrollProgressRef.current - smoothProg) * 0.065;
      ctx.clearRect(0, 0, w, h);

      const horizonY = h * 0.3;
      const activeFloat = smoothProg * (STOPS.length - 1); // 0..5

      // Project normalized tunnel depth z (0 = deep horizon, 1 = foreground)
      // with multi-turn winding S-curves
      const projectRoad = (z: number) => {
        const persp = Math.pow(Math.max(0.02, z), 1.9);
        const y = horizonY + persp * (h - horizonY + 34);
        const worldPhase = (1 - z) * 6.8 + smoothProg * 9.5;
        const sway =
          (Math.sin(worldPhase) * 0.22 + Math.cos(worldPhase * 0.55) * 0.09) *
          (1 - persp * 0.28);
        const cx = w * 0.5 + sway * w * 0.72;
        const halfWidth = 10 + persp * Math.min(w * 0.26, 260);
        return { x: cx, y, halfWidth, persp };
      };

      // Subtle dotted terrain flanking the two-line road
      const rows = 26;
      const cols = 34;
      for (let r = 1; r <= rows; r++) {
        const z = r / rows;
        const { x: roadX, y, halfWidth, persp } = projectRoad(z);
        const spread = 0.32 + persp * 1.45;
        for (let c = -cols / 2; c <= cols / 2; c++) {
          const xNorm = c / (cols / 2);
          const x = w * 0.5 + xNorm * w * 0.55 * spread;
          if (Math.abs(x - roadX) < halfWidth * 0.9) continue;
          const hill =
            Math.sin(c * 0.35 + r * 0.25 - smoothProg * 12) * 9 * persp +
            Math.cos(c * 0.2 - tick) * 3 * persp;
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.03 + persp * 0.12).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y + hill, 1.15 * persp + 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Two parallel glowing lines symbolizing the road
      const steps = 48;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        for (let s = 1; s <= steps; s++) {
          const z = s / steps;
          const { x, y, halfWidth } = projectRoad(z);
          const px = x + side * halfWidth;
          if (s === 1) ctx.moveTo(px, y);
          else ctx.lineTo(px, y);
        }
        ctx.strokeStyle = "rgba(196, 255, 50, 0.58)";
        ctx.lineWidth = 2.2;
        ctx.shadowColor = "rgba(196, 255, 50, 0.45)";
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // 6 Spacious Tunnel Checkpoint Circle Rings (0.28 spacing so only 2-3 appear at once)
      STOPS.forEach((stop, i) => {
        const rel = i - activeFloat;
        const z = 0.78 - rel * 0.28;
        if (z < 0.04 || z > 1.08) return;

        const { x, y, halfWidth, persp } = projectRoad(z);
        const ringR = Math.max(18, halfWidth * 1.24);
        const distToActive = Math.abs(i - activeFloat);
        const isCurrent = distToActive < 0.52;
        const passed = i < activeFloat - 0.35;

        // Outer tunnel gate circle ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y - ringR * 0.55, ringR, 0, Math.PI * 2);
        if (isCurrent) {
          ctx.strokeStyle = "rgba(196, 255, 50, 0.95)";
          ctx.lineWidth = 2.6;
          ctx.shadowColor = "#c4ff32";
          ctx.shadowBlur = 22;
        } else if (passed) {
          ctx.strokeStyle = "rgba(196, 255, 50, 0.42)";
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.18 + persp * 0.25).toFixed(2)})`;
          ctx.lineWidth = 1.3;
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Checkpoint label above ring
        ctx.fillStyle = isCurrent
          ? "#c4ff32"
          : passed
            ? "rgba(196, 255, 50, 0.65)"
            : "rgba(255, 255, 255, 0.55)";
        ctx.font = `${isCurrent ? "700" : "500"} ${Math.max(9, Math.round(9 + persp * 4))}px 'IBM Plex Mono', monospace`;
        ctx.textAlign = "center";
        ctx.fillText(stop.label.toUpperCase(), x, y - ringR * 1.65 - 6);
        ctx.restore();
      });

      // Glowing traveling light orb following through each circle one by one on scroll
      const orbZ = 0.72;
      const orbPos = projectRoad(orbZ);
      const orbY = orbPos.y - orbPos.halfWidth * 0.62;
      const orbGlow = ctx.createRadialGradient(orbPos.x, orbY, 2, orbPos.x, orbY, 34);
      orbGlow.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      orbGlow.addColorStop(0.25, "rgba(196, 255, 50, 0.85)");
      orbGlow.addColorStop(1, "rgba(196, 255, 50, 0)");
      ctx.fillStyle = orbGlow;
      ctx.beginPath();
      ctx.arc(orbPos.x, orbY, 34, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Real portrait photo (/portrait.png) sampled into halftone dots that SCATTER & TURN LIME on hover
  useEffect(() => {
    if (stopIndex !== 0) return;
    const canvas = portraitRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 560;
    canvas.width = size;
    canvas.height = size;

    let particles: DotParticle[] = [];
    let raf = 0;
    let cancelled = false;

    const imgEl = new Image();
    imgEl.crossOrigin = "anonymous";
    imgEl.src = "/portrait.png";

    const initParticles = (source: HTMLImageElement | null) => {
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.fillStyle = "#000000";
      octx.fillRect(0, 0, size, size);

      if (source && source.naturalWidth > 0) {
        // Center-crop upper portrait and boost contrast for razor-sharp facial recognition
        octx.filter = "contrast(1.38) brightness(1.06)";
        const aspect = source.naturalWidth / source.naturalHeight;
        let dw = size;
        let dh = size;
        let dx = 0;
        let dy = 0;
        if (aspect > 1) {
          dw = size * aspect;
          dx = (size - dw) / 2;
        } else {
          dh = size / aspect;
          dy = -size * 0.04;
        }
        octx.drawImage(source, dx, dy, dw, dh);
        octx.filter = "none";
      } else {
        octx.fillStyle = "#ffffff";
        octx.font = "800 320px Poppins, sans-serif";
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.fillText("H", size / 2, size / 2 + 12);
      }

      const data = octx.getImageData(0, 0, size, size).data;
      particles = [];
      const step = 4;
      const cx = size / 2;
      const cy = size / 2;

      for (let y = 3; y < size - 3; y += step) {
        for (let x = 3; x < size - 3; x += step) {
          const distEdge = Math.hypot(x - cx, y - cy) / (size * 0.5);
          if (distEdge > 0.96) continue;
          const edgeFade = distEdge > 0.78 ? 1 - (distEdge - 0.78) / 0.18 : 1;

          const idx = (y * size + x) * 4;
          const rawLum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;
          // Apply S-curve contrast so facial features pop crisply
          const boosted = Math.pow(rawLum, 0.85) * edgeFade;
          if (boosted < 0.07) continue;

          particles.push({
            hx: x,
            hy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            r: Math.max(0.65, boosted * 1.85),
            lum: boosted,
            limeBlend: 0
          });
        }
      }
    };

    imgEl.onload = () => {
      if (!cancelled) initParticles(imgEl);
    };
    imgEl.onerror = () => {
      if (!cancelled) initParticles(null);
    };

    const scatterRadius = 96;
    const tick = () => {
      ctx.clearRect(0, 0, size, size);
      const ptr = portraitPointer.current;

      for (const p of particles) {
        let near = false;
        if (ptr.active) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const d = Math.hypot(dx, dy);
          if (d < scatterRadius && d > 0.5) {
            near = true;
            const falloff = Math.pow(1 - d / scatterRadius, 1.5);
            p.vx += (dx / d) * falloff * 13;
            p.vy += (dy / d) * falloff * 13;
            p.limeBlend = Math.min(1, p.limeBlend + 0.25);
          }
        }
        if (!near) {
          p.limeBlend = Math.max(0, p.limeBlend - 0.04);
        }

        p.vx += (p.hx - p.x) * 0.09;
        p.vy += (p.hy - p.y) * 0.09;
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        const rCol = Math.round(240 - p.limeBlend * 44);
        const gCol = Math.round(242 + p.limeBlend * 13);
        const bCol = Math.round(240 - p.limeBlend * 190);
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${(0.3 + p.lum * 0.7).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [stopIndex]);

  const jumpToStop = (idx: number) => {
    setStopIndex(idx);
    const el = outerRef.current;
    if (!el) return;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = el.offsetTop + (idx / STOPS.length) * scrollable + 10;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const current = STOPS[stopIndex];

  return (
    <section id="about" ref={outerRef} className="journey-outer" aria-label="About Hemant">
      <div className="drive">
        <canvas ref={terrainRef} className="terrain-canvas" aria-hidden="true" />

        <div className={`journey-content${stopIndex % 2 === 1 ? " flipped" : ""}`}>
          {stopIndex % 2 === 1 && (
            <div className="journey-side">
              <div className="stat-cards-stack">
                {stopIndex === 1 && (
                  <>
                    <div className="stat-squircle">
                      <strong>U-19 Captain</strong>
                      <span>Moved from centre to forward; led early warm-ups &amp; taught juniors</span>
                    </div>
                    <div className="stat-squircle">
                      <strong>Sports Captain</strong>
                      <span>Discipline, handling losses &amp; injuries, taking group responsibility</span>
                    </div>
                  </>
                )}
                {stopIndex === 3 && (
                  <>
                    <div className="stat-squircle">
                      <strong>1360 SAT</strong>
                      <span>Superscore (1340 single sitting: Math 760, R&amp;W 580)</span>
                    </div>
                    <div className="stat-squircle">
                      <strong>90th %ile</strong>
                      <span>JEE Main without formal coaching · Class 12: 76.4% (73% overall)</span>
                    </div>
                  </>
                )}
                {stopIndex === 5 && (
                  <>
                    <div className="stat-squircle">
                      <strong>Gap Year 2026</strong>
                      <span>{education.now}</span>
                    </div>
                    <div className="stat-squircle">
                      <strong>US CS Applicant</strong>
                      <span>Next: {education.next}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          <div className="journey-copy">
            <span className="note" aria-hidden="true">
              {current.note}
            </span>
            <h2 className="section-h2">
              {current.title.replace(".", "")}
              <span>.</span>
            </h2>

            {stopIndex === 0 && (
              <>
                <p>
                  I am from <span className="highlight-acid">Sikar, Rajasthan</span>, and I am in a
                  gap year after Class 12. My first pull toward computers came through Scratch in
                  Class 6.
                </p>
                <p>
                  By Class 9 I was part of a team building a website for my city, and around 2022 a
                  mentor taught me HTML, CSS and JavaScript. Since then I have kept building: client
                  websites, small tools, and AI-assisted projects, alongside hackathons and
                  workshops.
                </p>
              </>
            )}

            {stopIndex === 1 && <p>{profile.about[1]}</p>}

            {stopIndex === 2 && (
              <dl className="toolkit-dl">
                {skillGroups.map((group) => (
                  <div key={group.title} className="toolkit-row">
                    <dt>{group.title}</dt>
                    <dd>{group.items}</dd>
                  </div>
                ))}
              </dl>
            )}

            {stopIndex === 3 && (
              <>
                <p>{profile.about[2]}</p>
                <p>{profile.about[3]}</p>
              </>
            )}

            {stopIndex === 4 && (
              <dl className="toolkit-dl">
                <div className="toolkit-row">
                  <dt>Night Shift</dt>
                  <dd>Hackathon by WeMakeDevs (17–23 Dec 2026) — participation certificate</dd>
                </div>
                <div className="toolkit-row">
                  <dt>Vibe2Ship</dt>
                  <dd>
                    Coding Ninjas in collaboration with Google for Developers — participation
                    certificate
                  </dd>
                </div>
                <div className="toolkit-row">
                  <dt>GUVI × HCL</dt>
                  <dd>&ldquo;Design, Build &amp; Launch with AI&rdquo; workshop (01 July 2026)</dd>
                </div>
              </dl>
            )}

            {stopIndex === 5 && (
              <>
                <p>{education.now}</p>
                <dl className="toolkit-dl">
                  {education.leadership.map((item, idx) => (
                    <div key={item} className="toolkit-row">
                      <dt>Role 0{idx + 1}</dt>
                      <dd>{item}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>

          {stopIndex % 2 === 0 && (
            <div className="journey-side">
              {stopIndex === 0 ? (
                <div
                  className="dot-portrait-box"
                  style={{ border: 0, background: "transparent" }}
                  title="Move cursor to scatter grain"
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    portraitPointer.current = {
                      x: ((e.clientX - r.left) / Math.max(1, r.width)) * 560,
                      y: ((e.clientY - r.top) / Math.max(1, r.height)) * 560,
                      active: true
                    };
                  }}
                  onPointerLeave={() => {
                    portraitPointer.current.active = false;
                  }}
                >
                  <canvas ref={portraitRef} aria-label="Interactive halftone dotted portrait" />
                </div>
              ) : (
                <div className="stat-cards-stack">
                  <div className="stat-squircle">
                    <strong>{stopIndex === 2 ? "5 Domains" : "3 Credentials"}</strong>
                    <span>
                      {stopIndex === 2
                        ? "Build · Design · Lead & teach · Communicate · Learning"
                        : "Vibe2Ship (Coding Ninjas × Google) · Night Shift (WeMakeDevs) · GUVI × HCL"}
                    </span>
                  </div>
                  <div className="stat-squircle">
                    <strong>{profile.location}</strong>
                    <span>Building for the web &amp; preparing for US Computer Science</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom progress bar */}
        <div className="route-bottom">
          <span className="meta">
            0{stopIndex + 1} / 0{STOPS.length}
          </span>

          <div className="route-track" role="tablist" aria-label="Journey stops">
            {STOPS.map((stop, idx) => (
              <button
                key={stop.id}
                type="button"
                className={`route-node${idx === stopIndex ? " active" : ""}`}
                onClick={() => jumpToStop(idx)}
                aria-selected={idx === stopIndex}
              >
                <span className="dot" aria-hidden="true" />
                <span>{stop.label}</span>
              </button>
            ))}
          </div>

          <a href="#services" className="meta" style={{ color: "var(--acid)" }}>
            What I Build ↓
          </a>
        </div>
      </div>
    </section>
  );
}
