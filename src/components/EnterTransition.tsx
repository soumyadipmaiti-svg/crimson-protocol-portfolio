import { useEffect, useRef } from "react";

/** Total entrance time. Keep in sync with the portfolio's enter timeout. */
export const ENTER_MS = 1500;

/** Horizontal digital-tear slices. Each one sweeps across with its own delay. */
const FRAGMENTS = [
  { t: "14%", h: "7vh", d: "0.05s" },
  { t: "33%", h: "3vh", d: "0.12s" },
  { t: "48%", h: "10vh", d: "0.02s" },
  { t: "67%", h: "4vh", d: "0.18s" },
  { t: "82%", h: "6vh", d: "0.09s" },
];

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  r: number;
  cool: boolean;
};

/**
 * Cinematic entrance: a liquid iris opens the landing page from the button,
 * the intro melts away, and a light burst with drifting particles and motion
 * trails carries the eye into the portfolio. All motion is CSS transforms
 * except one small canvas for the particles. Reduced motion skips it all.
 */
export default function EnterTransition({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = `${vw}px`;
    canvas.style.height = `${vh}px`;

    const root = document.documentElement;
    const ox = parseFloat(root.style.getPropertyValue("--ox")) || vw / 2;
    const oy = parseFloat(root.style.getPropertyValue("--oy")) || vh / 2;

    const sparks: Spark[] = [];
    const count = Math.max(28, Math.min(80, Math.round((vw * vh) / 24000)));
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 70 + Math.random() * 430;
      sparks.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.72,
        life: 0,
        max: 520 + Math.random() * 900,
        r: 0.7 + Math.random() * 2.1,
        cool: Math.random() < 0.22,
      });
    }

    let frame = 0;
    let start = 0;
    let last = 0;
    let disposed = false;

    const draw = (now: number) => {
      if (disposed) return;
      if (!start) {
        start = now;
        last = now;
      }
      const dt = Math.min(34, now - last);
      last = now;

      // Motion trails: erase a little of the last frame instead of clearing it.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${Math.min(0.5, 0.08 + dt * 0.014)})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        const t = s.life / s.max;
        if (t >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * (dt / 1000);
        s.y += s.vy * (dt / 1000);
        s.vx *= 0.972;
        s.vy = s.vy * 0.972 + 26 * (dt / 1000); // a little gravity, so it drifts

        const fade = (1 - t) * (1 - t);
        const alpha = 0.5 * fade;
        const radius = s.r * (1 + t * 1.4) * dpr;
        // Flat colours: racing red sparks, silver for the cool ones.
        ctx.fillStyle = s.cool
          ? `rgba(198,201,206,${alpha * 0.7})`
          : `rgba(229,36,50,${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * dpr, s.y * dpr, radius * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (now - start < ENTER_MS + 400) {
        frame = requestAnimationFrame(draw);
      }
    };

    frame = requestAnimationFrame(draw);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="enter-fx" aria-hidden="true">
      <span className="fx-burst" />
      <span className="fx-ring" />
      <span className="fx-ring fx-ring-2" />
      {FRAGMENTS.map((f) => (
        <span
          key={f.t}
          className="fx-frag"
          style={{ "--t": f.t, "--h": f.h, "--d": f.d } as React.CSSProperties}
        />
      ))}
      <canvas className="fx-particles" ref={canvasRef} />
      <span className="fx-wash" />
    </div>
  );
}
