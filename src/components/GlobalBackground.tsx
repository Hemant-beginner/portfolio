import { useEffect, useRef } from "react";

export default function GlobalBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const ptr = { x: -999, y: -999, active: false, strength: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: PointerEvent) => {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.active = true;
    };
    const onLeave = () => {
      ptr.active = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    let time = 0;
    const draw = () => {
      time += 0.006;
      ptr.strength += ((ptr.active ? 1 : 0) - ptr.strength) * 0.08;
      ctx.clearRect(0, 0, w, h);

      const scrollOffset = window.scrollY * 0.15;

      // Uniform 22x22px dot-grid
      ctx.fillStyle = "rgba(227, 229, 216, 0.14)";
      for (let gy = 11; gy < h; gy += 22) {
        for (let gx = 11; gx < w; gx += 22) {
          ctx.fillRect(gx, gy, 1.25, 1.25);
        }
      }

      // Uniform subtle wave lines across the entire site
      const lines = 48;
      const segs = 40;
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = "rgba(208, 216, 204, 0.09)";
      ctx.beginPath();
      for (let e = 0; e < lines; e++) {
        const baseY = (e / (lines - 1)) * h;
        for (let s = 0; s <= segs; s++) {
          const t = s / segs;
          const rawX = t * w;
          const waveY =
            baseY +
            Math.sin(t * 5.2 + time + e * 0.18 + scrollOffset * 0.01) * 24 +
            Math.cos(t * 8.1 - time * 1.1 + e * 0.1) * 8;
          if (s === 0) ctx.moveTo(rawX, waveY);
          else ctx.lineTo(rawX, waveY);
        }
      }
      ctx.stroke();

      // Subtle ambient neon-lime cursor glow
      if (ptr.strength > 0.02) {
        const grad = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 180);
        grad.addColorStop(0, `rgba(196, 255, 50, ${(0.075 * ptr.strength).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 1
      }}
    />
  );
}
