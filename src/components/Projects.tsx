import { useEffect, useRef } from "react";

/** Featured project with a gentle pointer tilt and image parallax. */
export default function Projects() {
  const cardRef = useRef<HTMLElement>(null);
  const shotRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef(0);
  const rectRef = useRef<DOMRect | null>(null);
  const pointRef = useRef({ x: 0, y: 0 });

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  /* One write per frame, and the box is measured once on enter instead of
     on every pointer event. */
  const apply = () => {
    frameRef.current = 0;
    const card = cardRef.current;
    const b = rectRef.current;
    if (!card || !b) return;
    const x = (pointRef.current.x - b.left) / b.width - 0.5;
    const y = (pointRef.current.y - b.top) / b.height - 0.5;
    card.style.transform = `perspective(1100px) rotateX(${(-y * 2.4).toFixed(2)}deg) rotateY(${(x * 2.4).toFixed(2)}deg)`;
    if (shotRef.current) {
      shotRef.current.style.transform = `scale(1.05) translate(${(-x * 10).toFixed(1)}px, ${(-y * 8).toFixed(1)}px)`;
    }
  };

  const onEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    rectRef.current = cardRef.current?.getBoundingClientRect() ?? null;
  };

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    pointRef.current = { x: e.clientX, y: e.clientY };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(apply);
  };

  const onLeave = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    rectRef.current = null;
    if (cardRef.current) cardRef.current.style.transform = "";
    if (shotRef.current) shotRef.current.style.transform = "";
  };

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <header className="sec-head reveal">
        <span className="mono sec-index">04 — PROJECTS</span>
        <h2 id="projects-title">Built, shipped.<br /><em>Live on the internet.</em></h2>
      </header>

      <article
        className="project reveal"
        id="project-vayuvarta"
        ref={cardRef}
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="project-visual">
          <picture>
            <source type="image/avif" srcSet="/projects/vayuvarta.avif" />
            <source type="image/webp" srcSet="/projects/vayuvarta.webp" />
            <img
              className="shot"
              ref={shotRef}
              src="/projects/vayuvarta.jpg"
              alt="VayuVarta home page with the robot mascot and the login panel"
              width={1080}
              height={675}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <span className="project-tag mono">FEATURED / 2026</span>
        </div>
        <div className="project-body">
          <div className="project-head">
            <h3>VayuVarta</h3>
            <span className="mono status"><i></i>LIVE</span>
          </div>
          <p className="project-desc">
            An AI weather intelligence platform: live city search, hourly and
            7-day forecasts, an AI assistant (VayuGPT), voice chat and weather
            alerts — wrapped in a clean, responsive interface.
          </p>
          <p className="role"><strong>My role:</strong> Idea to launch, built end to end. My brain, AI agents on the side.</p>
          <ul className="stack" aria-label="Tech stack">
            <li>React</li><li>TypeScript</li><li>Vite</li><li>Python</li>
            <li>FastAPI</li><li>Supabase</li><li>Gemini AI</li><li>Open-Meteo</li>
          </ul>
          <div className="project-links">
            <a className="btn btn-solid" href="https://vayu-varta1-0.vercel.app" target="_blank" rel="noopener noreferrer">
              Live demo
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a className="btn btn-line" href="https://github.com/soumyadipmaiti-svg/VayuVarta1.0" target="_blank" rel="noopener noreferrer">
              Source on GitHub
            </a>
          </div>
        </div>
      </article>

      <div className="project-slot reveal">
        <span className="mono">NEXT / IN THE LAB</span>
        <p>More projects are being built. This space is saved for them.</p>
      </div>
    </section>
  );
}
