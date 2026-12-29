import { lazy, Suspense } from "react";
import { CONTACT } from "../data/portfolio";

/* The clay robot is a WebGL scene. It loads in its own chunk, while the
   intro is still on screen, so the first paint stays light. */
const ClayRobot = lazy(() => import("@/components/originkit/ui/clay-robot"));

/** Editorial hero with the Originkit Clay Robot as the interactive companion. */
export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-glow"></div>
        <p className="hero-ghost">MAITI</p>
      </div>

      <div className="hero-inner">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker mono">
              <span className="dot"></span>AI/ML DEVELOPER <b>·</b> CREATIVE TECHNOLOGIST
            </p>
            <h1 className="hero-title" id="hero-title">
              <span className="hero-name">SOUMYADIP MAITI</span>
              <span className="hero-line">Where curiosity</span>
              <span className="hero-line">meets <em>code.</em></span>
            </h1>
            <p className="hero-lead">
              I'm Soumyadip, a 1st year AI/ML student who builds real products
              by pairing my own ideas with AI agents. Learner first, builder always.
            </p>
            <p className="hero-tag mono">IDEAS → DESIGN → CODE → SHIP</p>
            <div className="hero-actions">
              <a className="btn btn-solid" href="#services">
                Let's work together
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a className="btn btn-line" href="#projects">Explore projects</a>
            </div>
            <ul className="socials" aria-label="Social links">
              <li><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
              <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>Email ↗</a></li>
            </ul>
          </div>

          {/* Clay Robot: interactive hero companion. It follows the cursor over the whole page and walks. */}
          <figure className="hero-robot reveal">
            <div className="robot-frame">
              <Suspense fallback={null}>
              <ClayRobot
                animate
                delay={0.25}
                colors={{ clay: "#E52432", visor: "#111315", eyes: "#F4F4F4" }}
                background={{ top: "#1B1E22", bottom: "#111315", shadow: "#A81725", shadowDepth: 30 }}
                scale={102}
                response={{ track: "page", headTurn: 8, eyeTravel: 6, followSpeed: 6, hop: 7 }}
                walk
                walkSpeed={4}
                wave
                blink
                glance={2}
                advanced={{ eyeGlow: 0.75, sunAngle: 90, sunElevation: 24, sunStrength: 1, skyStrength: 0.8, shadowSoftness: 8, occlusion: 1, gradientCurve: 1.4, cameraDistance: 30 }}
                style={{ width: "100%", height: "100%" }}
              />
              </Suspense>
              <span className="corner c1" aria-hidden="true"></span>
              <span className="corner c2" aria-hidden="true"></span>
              <span className="corner c3" aria-hidden="true"></span>
              <span className="corner c4" aria-hidden="true"></span>
            </div>
            <figcaption className="mono">FIG. 01 — CLAY COMPANION / MOVE YOUR CURSOR</figcaption>
          </figure>
        </div>

        <div className="hero-meta mono">
          <span>1ST YEAR — AI/ML</span>
          <span>BUILDING IN PUBLIC</span>
          <a href="#about">SCROLL ↓</a>
        </div>
      </div>
    </section>
  );
}
