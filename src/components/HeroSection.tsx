import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { contact, education, profile } from "../data/profile";

const VS_SOURCE = `
attribute vec2 uv;
uniform vec3 pose;
uniform float time;
varying vec3 vPos;
varying vec3 vNorm;

vec3 evalTorus(float u, float v, float t) {
  float a = 2.0 * v - 3.0 * u + t;
  float b = 3.0 * v + 2.0 * u - t;
  float c = 3.0 * u + t;
  float tube = 0.258 + 0.048 * sin(a) + 0.02 * cos(b) + 0.022 * sin(c);
  float r = 0.611 + 0.035 * sin(c) + tube * cos(v);
  return vec3(cos(u) * r, sin(u) * r, 0.145 * sin(3.0 * u - t) + tube * sin(v));
}

vec3 orient(vec3 p, vec3 poseVec) {
  float cz = cos(poseVec.z), sz = sin(poseVec.z);
  p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);
  float cy = cos(poseVec.y), sy = sin(poseVec.y);
  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
  float cx = cos(poseVec.x), sx = sin(poseVec.x);
  return vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
}

void main() {
  float u = uv.x * 6.2831853;
  float v = uv.y * 6.2831853;
  float eps = 0.01;
  vec3 p0 = evalTorus(u, v, time);
  vec3 pu = evalTorus(u + eps, v, time) - p0;
  vec3 pv = evalTorus(u, v + eps, time) - p0;
  vec3 n0 = normalize(cross(pu, pv));

  vec3 pos = orient(p0, pose);
  vPos = pos;
  vNorm = orient(n0, pose);
  gl_Position = vec4(pos.xy, -pos.z, 0.996 - pos.z * 0.055);
}
`;

const FS_SOURCE = `
precision highp float;
varying vec3 vPos;
varying vec3 vNorm;

float strip(float y, float lo, float hi, float edge) {
  return smoothstep(lo - edge, lo + edge, y) * (1.0 - smoothstep(hi - edge, hi + edge, y));
}

void main() {
  vec3 n = normalize(vNorm);
  vec3 viewDir = normalize(vec3(vPos.xy * 0.065, -1.0));
  vec3 r = reflect(viewDir, n);
  float y = r.y + 0.23 * r.x - 0.12 * r.z;

  float light = 0.16
    + strip(y, -0.55, 0.02, 0.16) * 0.48
    + strip(y, 0.18, 0.72, 0.14) * 0.85
    + strip(y, 0.78, 1.35, 0.22) * 0.65;
  float rim = pow(1.0 - abs(n.z), 3.0);
  vec3 chrome = vec3(0.985, 0.99, 1.0) * light + 0.52 * rim;

  float lime = strip(y, -1.3, -0.61, 0.05) * (0.69 + 0.32 * r.x)
             + strip(y, 0.005, 0.05, 0.009) * 0.85;
  lime = clamp(lime, 0.0, 1.0);
  vec3 col = mix(chrome, vec3(0.81, 1.0, 0.05) * (0.96 + 0.3 * r.z), lime);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const torusCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cvDialogRef = useRef<HTMLDialogElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const [sigKey, setSigKey] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [torusReady, setTorusReady] = useState(false);
  const [frameDelta, setFrameDelta] = useState({ w: 0, h: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [ripplingChar, setRipplingChar] = useState<number | null>(null);
  const rippleTimerRef = useRef<number | null>(null);
  const dragOrigin = useRef<{ x: number; y: number; w: number; h: number } | null>(null);

  // Pointer state for wave/dot-mesh distortion field
  const wavePointer = useRef({ x: -9999, y: -9999, active: false, press: 0, strength: 0 });
  // Pointer/spin state for WebGL torus
  const torusPose = useRef({ tx: 0.32, ty: 0.2, x: 0.32, y: 0.2, spinOffset: 0 });

  // Hero Wave + 22x22 Dot-Grid Canvas with pointer swirl & radial neon-lime glow
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = waveCanvasRef.current;
    if (!hero || !canvas) return;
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

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      wavePointer.current.x = e.clientX - rect.left;
      wavePointer.current.y = e.clientY - rect.top;
      wavePointer.current.active = true;
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      torusPose.current.tx = 0.32 + ny * 0.42;
      torusPose.current.ty = 0.2 + nx * 0.55;
    };
    const onDown = () => {
      wavePointer.current.press = 1;
    };
    const onUp = () => {
      wavePointer.current.press = 0;
    };
    const onLeave = () => {
      wavePointer.current.active = false;
      wavePointer.current.press = 0;
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    hero.addEventListener("pointerleave", onLeave);

    let time = 0;
    const draw = () => {
      time += 0.008;
      const ptr = wavePointer.current;
      ptr.strength += ((ptr.active ? 1 : 0) - ptr.strength) * 0.1;

      ctx.clearRect(0, 0, w, h);

      const radius = Math.min(w * 0.38, 230) + ptr.press * 70;
      const rSq = radius * radius;

      const displace = (px: number, py: number): [number, number] => {
        if (ptr.strength < 0.01) return [px, py];
        const dx = px - ptr.x;
        const dy = py - ptr.y;
        const dSq = dx * dx + dy * dy;
        if (dSq > rSq || dSq < 1) return [px, py];
        const d = Math.sqrt(dSq);
        const falloff = Math.pow(1 - d / radius, 2) * ptr.strength;
        const push = (28 + ptr.press * 22) * falloff;
        const swirl = 18 * falloff;
        return [
          px + (dx / d) * push - (dy / d) * swirl,
          py + (dy / d) * push + (dx / d) * swirl
        ];
      };

      // Improved concentric neon-lime cursor wave rings & radial glow
      if (ptr.strength > 0.02) {
        const grad = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, radius * 1.15);
        grad.addColorStop(0, `rgba(200, 255, 84, ${(0.2 * ptr.strength).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(196, 255, 50, ${(0.07 * ptr.strength).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        for (let ring = 1; ring <= 4; ring++) {
          const ringR = ((ring * 46 + time * 95) % (radius * 0.95)) + 16;
          const alpha = Math.sin((ringR / radius) * Math.PI) * 0.34 * ptr.strength;
          if (alpha > 0.015) {
            ctx.beginPath();
            ctx.arc(ptr.x, ptr.y, ringR, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(196, 255, 50, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
      }

      // Tunnel perspective rings flowing toward the viewer + 69 horizontal wave curves
      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxTunnelR = Math.hypot(w, h) * 0.58;
      for (let k = 0; k < 14; k++) {
        const phase = ((k / 14 + time * 0.14) % 1);
        const persp = Math.pow(phase, 2.1);
        const rx = 40 + persp * maxTunnelR;
        const ry = 22 + persp * maxTunnelR * 0.58;
        const alpha = Math.sin(phase * Math.PI) * 0.085;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = k % 3 === 0
          ? `rgba(196, 255, 50, ${(alpha * 1.4).toFixed(3)})`
          : `rgba(220, 226, 218, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.8 + persp * 0.7;
        ctx.stroke();
      }

      // 69 horizontal wave curves
      const lines = 69;
      const segs = 48;
      ctx.lineWidth = 0.78;
      ctx.strokeStyle = "rgba(208, 216, 204, 0.115)";
      ctx.beginPath();
      for (let e = 0; e < lines; e++) {
        const baseY = (e / (lines - 1)) * h;
        for (let s = 0; s <= segs; s++) {
          const t = s / segs;
          const rawX = t * w;
          const waveY =
            baseY +
            (Math.sin(t * 5.45 + time + e * 0.15) * 0.265 +
              Math.cos(t * 8.6 - time * 1.2 + e * 0.09) * 0.062) *
              110;
          const [dx, dy] = displace(rawX, waveY);
          if (s === 0) ctx.moveTo(dx, dy);
          else ctx.lineTo(dx, dy);
        }
      }
      ctx.stroke();

      // 22x22px dot-grid
      ctx.fillStyle = "rgba(227, 229, 216, 0.18)";
      for (let gy = 11; gy < h; gy += 22) {
        for (let gx = 11; gx < w; gx += 22) {
          const [dx, dy] = displace(gx, gy);
          ctx.fillRect(dx, dy, 1.35, 1.35);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Raw WebGL 1 128x64 Parametric Torus ("o" in Portfolio)
  useEffect(() => {
    const canvas = torusCanvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VS_SOURCE);
    const fs = compile(gl.FRAGMENT_SHADER, FS_SOURCE);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const uSteps = 128;
    const vSteps = 64;
    const verts = new Float32Array((uSteps + 1) * (vSteps + 1) * 2);
    let ptr = 0;
    for (let i = 0; i <= uSteps; i++) {
      for (let j = 0; j <= vSteps; j++) {
        verts[ptr++] = i / uSteps;
        verts[ptr++] = j / vSteps;
      }
    }

    const indices = new Uint16Array(uSteps * vSteps * 6);
    let idx = 0;
    for (let i = 0; i < uSteps; i++) {
      for (let j = 0; j < vSteps; j++) {
        const a = i * (vSteps + 1) + j;
        const b = a + vSteps + 1;
        indices[idx++] = a;
        indices[idx++] = b;
        indices[idx++] = a + 1;
        indices[idx++] = b;
        indices[idx++] = b + 1;
        indices[idx++] = a + 1;
      }
    }

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);

    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    gl.useProgram(prog);
    const uvLoc = gl.getAttribLocation(prog, "uv");
    gl.enableVertexAttribArray(uvLoc);
    gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0);

    const poseLoc = gl.getUniformLocation(prog, "pose");
    const timeLoc = gl.getUniformLocation(prog, "time");

    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
    setTorusReady(true);

    let raf = 0;
    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) * 0.001;
      const p = torusPose.current;
      p.x += (p.tx - p.x) * 0.08;
      p.y += (p.ty + p.spinOffset - p.y) * 0.08;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.min(480, Math.round((canvas.clientWidth || 220) * dpr));
      if (canvas.width !== size || canvas.height !== size) {
        canvas.width = size;
        canvas.height = size;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const scrollTwist = (window.scrollY / Math.max(1, window.innerHeight)) * 4;
      gl.uniform3f(poseLoc, p.x, p.y, t * 0.35 + scrollTwist);
      gl.uniform1f(timeLoc, t * 1.15);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Resizable bounding box handlers
  useEffect(() => {
    if (!isResizing) return;

    const onMove = (e: PointerEvent) => {
      if (!dragOrigin.current) return;
      const dx = e.clientX - dragOrigin.current.x;
      const dy = e.clientY - dragOrigin.current.y;
      setFrameDelta({
        w: Math.max(-140, Math.min(120, dragOrigin.current.w + dx)),
        h: Math.max(-45, Math.min(90, dragOrigin.current.h + dy))
      });
    };

    const onUp = () => {
      setIsResizing(false);
      dragOrigin.current = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [isResizing]);

  const startResize = (e: React.PointerEvent) => {
    e.preventDefault();
    dragOrigin.current = { x: e.clientX, y: e.clientY, w: frameDelta.w, h: frameDelta.h };
    setIsResizing(true);
  };

  const toggleAmbientSound = () => {
    if (!soundOn) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = audioCtxRef.current ?? new AudioCtx();
        audioCtxRef.current = ctx;
        if (ctx.state === "suspended") void ctx.resume();

        const gain = ctx.createGain();
        gain.gain.value = 0.032;
        gain.connect(ctx.destination);
        gainNodeRef.current = gain;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = "sine";
        osc2.type = "triangle";
        osc1.frequency.value = 110;
        osc2.frequency.value = 164.81;
        osc1.connect(gain);
        osc2.connect(gain);
        osc1.start();
        osc2.start();
        setSoundOn(true);
      } catch {
        setSoundOn(false);
      }
    } else {
      if (gainNodeRef.current) gainNodeRef.current.gain.value = 0;
      setSoundOn(false);
    }
  };

  // Trigger a one-shot water ripple on a single character when hovered
  const triggerCharRipple = (idx: number) => {
    setRipplingChar(idx);
    if (rippleTimerRef.current) window.clearTimeout(rippleTimerRef.current);
    rippleTimerRef.current = window.setTimeout(() => {
      setRipplingChar((cur) => (cur === idx ? null : cur));
    }, 660);
  };

  const prefixChars = ["P", "o", "r", "t", "f"];
  const suffixChars = ["l", "i", "o"];

  return (
    <section ref={heroRef} id="home" className="hero-band" aria-label="Hero">
      <div className="distortion" aria-hidden="true">
        <canvas ref={waveCanvasRef} />
      </div>

      {/* Floating & roaming background tool icons */}
      <div className="tool-sky" aria-hidden="true">
        <svg className="tool-float roam-a" style={{ top: "14%", left: "9%", width: 38 }} viewBox="0 0 24 24" fill="none" stroke="#c4ff32" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.8" fill="#c4ff32" />
        </svg>
        <svg className="tool-float roam-b blurred" style={{ top: "20%", left: "30%", width: 28 }} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.6">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M9 15c0 1.2.8 2 2 2s2-.8 2-2V9m4 2.5c0-1-.8-1.5-1.8-1.5s-1.7.6-1.7 1.4c0 2 3.5 1.1 3.5 3.1 0 1-.8 1.5-1.9 1.5-1 0-1.8-.5-2-1.2" />
        </svg>
        <svg className="tool-float roam-c" style={{ top: "16%", right: "13%", width: 34 }} viewBox="0 0 24 24" fill="none" stroke="#d5d5d5" strokeWidth="1.5">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
        <svg className="tool-float roam-b" style={{ top: "48%", left: "5%", width: 32 }} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
        <svg className="tool-float roam-a hide-sm" style={{ bottom: "20%", left: "22%", width: 30 }} viewBox="0 0 24 24" fill="none" stroke="#c4ff32" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18" />
        </svg>
        <svg className="tool-float roam-c hide-sm blurred" style={{ bottom: "22%", right: "16%", width: 32 }} viewBox="0 0 24 24" fill="none" stroke="#c4ff32" strokeWidth="1.6">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
        <svg className="tool-float roam-a" style={{ top: "34%", right: "6%", width: 30 }} viewBox="0 0 24 24" fill="none" stroke="#c29cff" strokeWidth="1.5">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7" />
          <path d="M12 22V12M21 7l-9 5-9-5" />
        </svg>
        <svg className="tool-float roam-b hide-sm" style={{ top: "14%", left: "54%", width: 26 }} viewBox="0 0 24 24" fill="none" stroke="#c4ff32" strokeWidth="1.5">
          <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4z" />
        </svg>
        <svg className="tool-float roam-c hide-sm" style={{ bottom: "16%", left: "46%", width: 28 }} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.5">
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
        <svg className="tool-float roam-a blurred" style={{ bottom: "32%", right: "7%", width: 28 }} viewBox="0 0 24 24" fill="none" stroke="#c4ff32" strokeWidth="1.5">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M9 9h6v6H9z" />
        </svg>
      </div>

      {/* Main interactive stage */}
      <div className="hero-stage">
        <div
          className="stage"
          style={{ width: `calc(min(77vw, 1320px, 139svh) + ${frameDelta.w}px)` }}
        >
          <div
            className={`selection-frame${isResizing ? " dragging" : ""}`}
            style={{
              height: `calc(clamp(210px, 32cqw, 420px) + ${frameDelta.h}px)`
            }}
          >
            <span className="grip tl" onPointerDown={startResize} />
            <span className="grip tc" onPointerDown={startResize} />
            <span className="grip tr" onPointerDown={startResize} />
            <span className="grip mr" onPointerDown={startResize} />
            <span className="grip br" onPointerDown={startResize} />
            <span className="grip bc" onPointerDown={startResize} />
            <span className="grip bl" onPointerDown={startResize} />
            <span className="grip ml" onPointerDown={startResize} />

            <p className="hero-discipline">
              Computer Science Applicant <span className="amp">&amp;</span> Creative Builder
            </p>

            <h1 className="word">
              <span>
                {prefixChars.map((ch, idx) => (
                  <span
                    key={idx}
                    className={`word-char${ripplingChar === idx ? " rippling" : ""}`}
                    onPointerEnter={() => triggerCharRipple(idx)}
                  >
                    {ch}
                  </span>
                ))}
              </span>
              <span
                className="sculpture"
                title="Click to spin 3D torus"
                onClick={() => {
                  torusPose.current.spinOffset += Math.PI * 2;
                }}
              >
                <canvas
                  ref={torusCanvasRef}
                  className={torusReady ? "ready" : undefined}
                  aria-hidden="true"
                />
              </span>
              <span>
                {suffixChars.map((ch, idx) => {
                  const ci = prefixChars.length + idx;
                  return (
                    <span
                      key={ci}
                      className={`word-char${ripplingChar === ci ? " rippling" : ""}`}
                      onPointerEnter={() => triggerCharRipple(ci)}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            </h1>

            <button
              key={sigKey}
              type="button"
              className="signature-btn"
              onClick={() => setSigKey((k) => k + 1)}
              aria-label="Replay Hemant's signature"
              title="Replay signature"
            >
              <svg viewBox="0 0 320 96" aria-hidden="true">
                <path
                  className="sig-path"
                  d="M 22 66 C 28 36, 36 16, 40 14 C 34 42, 28 62, 26 70 M 29 44 C 42 40, 56 38, 66 36 C 68 18, 74 12, 76 14 C 70 36, 64 56, 64 68 C 72 52, 84 44, 94 46 C 102 48, 100 60, 90 62 C 82 64, 84 48, 98 46 C 108 46, 110 62, 118 60 C 126 58, 130 44, 138 44 C 144 44, 142 60, 148 60 C 154 60, 160 44, 168 44 C 174 44, 174 60, 182 58 C 192 56, 200 44, 210 44 C 218 44, 216 58, 206 60 C 198 60, 200 46, 214 46 C 222 46, 224 58, 232 58 C 242 58, 248 44, 256 44 C 262 44, 260 58, 268 58 C 276 58, 286 30, 294 14 C 288 36, 284 52, 286 60 C 292 56, 300 50, 308 46"
                />
                <path className="sig-underline" d="M 18 82 C 110 74, 215 70, 302 66" />
              </svg>
            </button>

            <div className="drag-hint" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#ffffff">
                <path d="M4 2l16 9-7 2-3 7z" />
              </svg>
              <span className="drag-hint-pill">Drag me</span>
            </div>
          </div>
        </div>

        <p className="hero-subline">
          I am <strong>{profile.name}</strong> from {profile.location} — building for the web,
          playing basketball, and applying to study Computer Science in the United States. Still
          becoming.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-lime">
            View projects <span aria-hidden="true">↓</span>
          </a>
          <Link to="/story" className="btn-outline">
            Enter 3D Story (in progress) <span aria-hidden="true">→</span>
          </Link>
          <a
            href="/hemant-cv.pdf"
            download="Hemant-CV.pdf"
            className="btn-outline"
          >
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* Hero footer */}
      <div className="hero-foot">
        <div className="hero-socials">
          <a
            href={contact.rows[1].href}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.16c-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a href={contact.rows[0].href} aria-label="Email Hemant" title="Email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <polyline points="3 7 12 13 21 7" />
            </svg>
          </a>
        </div>

        <a href="#projects" className="scroll-cue">
          <span className="mouse-capsule" aria-hidden="true">
            <span className="mouse-wheel" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <button
          type="button"
          className="sound-toggle"
          aria-pressed={soundOn}
          onClick={toggleAmbientSound}
        >
          <span className="eq-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>{soundOn ? "Sound on" : "Sound off"}</span>
        </button>
      </div>

      {/* Printable CV Summary Modal */}
      <dialog
        ref={cvDialogRef}
        className="project-world"
        onClick={(e) => {
          if (e.target === cvDialogRef.current) cvDialogRef.current.close();
        }}
      >
        <div className="modal-bar">
          <button
            type="button"
            className="btn-outline"
            style={{ height: 36, padding: "0 14px", fontSize: 13 }}
            onClick={() => cvDialogRef.current?.close()}
          >
            × Close
          </button>
          <span className="meta">Hemant — Curriculum Vitae Summary</span>
          <button
            type="button"
            className="btn-lime"
            style={{ height: 36, padding: "0 16px", fontSize: 13 }}
            onClick={() => window.print()}
          >
            Print / Save PDF
          </button>
        </div>
        <div style={{ padding: 28, display: "grid", gap: 18 }}>
          <div>
            <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontSize: 28 }}>
              {profile.name}
            </h3>
            <p style={{ margin: 0, color: "var(--muted)" }}>
              {profile.eyebrow} · {profile.location} · {contact.rows[0].value}
            </p>
          </div>
          <div>
            <div className="meta" style={{ color: "var(--acid)", marginBottom: 8 }}>
              Education &amp; Standardized Tests
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: "var(--body-copy)", lineHeight: 1.7 }}>
              {education.schools.map((s) => (
                <li key={s.name}>
                  <strong>{s.name}</strong> — {s.detail}
                </li>
              ))}
              {education.results.map((r) => (
                <li key={r.label}>
                  <strong>{r.label}:</strong>{" "}
                  {r.label === "Class 12" ? (
                    <span>
                      <strong style={{ fontSize: "1.1em", color: "#ffffff" }}>76.4%</strong>{" "}
                      <span style={{ fontSize: "0.86em" }}>best five subjects</span>{" "}
                      <span style={{ fontSize: "0.78em", color: "var(--muted)" }}>73% overall</span>
                    </span>
                  ) : (
                    r.value
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="meta" style={{ color: "var(--acid)", marginBottom: 8 }}>
              Hackathons &amp; Certificates
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: "var(--body-copy)", lineHeight: 1.7 }}>
              <li>Vibe2Ship — Coding Ninjas in collaboration with Google for Developers</li>
              <li>Night Shift Hackathon — WeMakeDevs (17–23 Dec 2026)</li>
              <li>GUVI × HCL Workshop — Design, Build &amp; Launch with AI (01 July 2026)</li>
            </ul>
          </div>
        </div>
      </dialog>
    </section>
  );
}
