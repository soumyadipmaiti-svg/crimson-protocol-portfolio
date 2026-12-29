import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ConnectInvite from "../components/ConnectInvite";
import { CONTACT } from "../data/portfolio";
import { usePageMeta } from "../hooks/usePageMeta";
import { SITE } from "../data/site";

const BOOT_LINES = [
  "> crimson_protocol --boot",
  "> loading developer profile...",
  "> status: offline... kind of",
  "> opening the real one",
];

/** Plays a short decorative typing effect. Reduced motion shows the full line at once. */
function useTypewriter(text: string, active: boolean, speed = 26) {
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [out, setOut] = useState(reduce ? text : "");
  useEffect(() => {
    if (reduce || !active) {
      if (reduce) setOut(text);
      return;
    }
    setOut("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [text, active, speed, reduce]);
  return out;
}

/** /the-real-developer — playful offline notice, identity and WhatsApp QR contact. */
export default function RealDeveloper() {
  usePageMeta({
    title: "The Real Developer — Soumyadip Maiti",
    description:
      "The developer behind CRIMSON PROTOCOL: identity, current build status and a direct WhatsApp line. Curious, honest and building every day.",
    path: "/the-real-developer",
    noindex: false,
  });
  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [booted, setBooted] = useState(reduce);
  const [typedLine, setTypedLine] = useState(0);
  const bootTimer = useRef(0);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "The Real Developer — Soumyadip Maiti";
    window.scrollTo(0, 0);
    if (!reduce) {
      bootTimer.current = window.setTimeout(() => setBooted(true), 1850);
    }
    return () => {
      document.title = prevTitle;
      window.clearTimeout(bootTimer.current);
    };
  }, [reduce]);

  useEffect(() => {
    if (!booted || reduce) return;
    const id = window.setInterval(() => {
      setTypedLine((n) => Math.min(BOOT_LINES.length, n + 1));
    }, 240);
    return () => window.clearInterval(id);
  }, [booted, reduce]);

  const statusText = useTypewriter("deep in the build zone.", booted, 34);
  const skipBoot = () => {
    window.clearTimeout(bootTimer.current);
    setBooted(true);
  };

  return (
    <div className="real-page">
      {/* Cinematic boot intro */}
      {!booted && (
        <div className="rd-boot" role="status" aria-label="Opening The Real Developer page">
          <div className="rd-boot-inner">
            <span className="mark"><i></i>CRIMSON PROTOCOL <b>/</b> PRIVATE CHANNEL</span>
            <pre className="rd-boot-lines mono">
              {BOOT_LINES.map((line, i) => (
                <span key={line}>
                  {line}
                  {"\n"}
                </span>
              ))}
            </pre>
            <button className="rd-boot-skip mono" type="button" onClick={skipBoot}>
              SKIP INTRO →
            </button>
          </div>
        </div>
      )}

      <div className="rd-atmos" aria-hidden="true">
        <div className="fine-grid"></div>
        <div className="rd-bloom rd-bloom-a"></div>
        <div className="rd-bloom rd-bloom-b"></div>
        <div className="grain"></div>
      </div>

      <header className="rd-top">
        <Link className="rd-back mono" to="/">← BACK TO PORTFOLIO</Link>
        <span className="mono dim">CRIMSON PROTOCOL <b>/</b> THE REAL ONE</span>
      </header>

      <main className={`rd-main${booted ? " is-in" : ""}`}>
        <section className="rd-hero" aria-labelledby="rd-title">
          <span className="rd-badge mono">
            <i aria-hidden="true"></i>[ CURRENT STATUS: BUILDING SOMETHING NEW ]
          </span>
          <p className="rd-badge-note mono">
            PLAYFUL STATUS DISPLAY — THIS IS A DECORATIVE MOOD BADGE, NOT A LIVE AVAILABILITY FEED.
          </p>

          <h1 className="rd-title" id="rd-title">
            <span className="rd-line"><span>The developer is</span></span>
            <span className="rd-line"><span>currently offline...</span></span>
            <span className="rd-line rd-accent"><span>kind of.</span></span>
          </h1>

          <div className="rd-message">
            <p className="rd-lead">Actually, he's busy building something new. ☕</p>
            <p>
              Currently debugging life, experimenting with AI, turning random
              ideas into code, and occasionally wondering why the code worked
              five minutes ago.
            </p>
            <p className="rd-status mono" aria-label="Status: deep in the build zone.">
              STATUS: <span className="rd-typed">{reduce ? "deep in the build zone." : statusText}</span>
              <span className="rd-caret" aria-hidden="true"></span>
            </p>
            <p>No promises on response time. Great ideas are always welcome, though.</p>
          </div>
        </section>

        {/* Floating technical details (decorative) */}
        <div className="rd-floaters mono" aria-hidden="true">
          <span style={{ "--fx": "4%", "--fy": "12%", "--ft": "9s" } as React.CSSProperties}>const ideas = build();</span>
          <span style={{ "--fx": "72%", "--fy": "22%", "--ft": "11s" } as React.CSSProperties}>while (curious) {"{ learn(); }"}</span>
          <span style={{ "--fx": "58%", "--fy": "72%", "--ft": "10s" } as React.CSSProperties}>git commit -m "why not"</span>
          <span style={{ "--fx": "8%", "--fy": "64%", "--ft": "12s" } as React.CSSProperties}>// TODO: sleep()</span>
        </div>

        <section className="rd-identity" aria-label="Identity">
          <span className="mono sec-index">WHO IS BEHIND THE CODE</span>
          <h2 className="rd-name">SOUMYADIP MAITI</h2>
          <p className="rd-role mono">AI/ML DEVELOPER <b>|</b> CREATIVE TECHNOLOGIST</p>
          <p className="rd-quote">"Building ideas, experimenting with technology, and turning curiosity into code."</p>
        </section>

        <section className="rd-connect" id="connect" aria-labelledby="rd-connect-title">
          <div className="rd-connect-head">
            <span className="mono sec-index">DIRECT LINE — WHATSAPP</span>
            <h2 id="rd-connect-title">LET'S CONNECT.</h2>
            <p>Got an interesting idea, project or opportunity? Let's make something happen.</p>
          </div>

          <div className="connect-grid rd-connect-grid">
            <div className="connect-qr">
              <ConnectInvite />
            </div>
            <div className="connect-info">
              <span className="mono sec-index">NO COLD CALLS. NO SMS.</span>
              <p className="wa-warning mono" role="note">
                <span aria-hidden="true">⚠</span> WHATSAPP ONLY — CALLS AND SMS ARE NOT AVAILABLE.
              </p>
              <p className="rd-connect-copy">
                Prefer a direct link? Open WhatsApp and the number appears there.
                The scanner shows the same line without printing it here.
              </p>
              <a
                className="btn btn-line"
                href={CONTACT.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp instead ↗
              </a>
            </div>
          </div>
        </section>

        <footer className="rd-foot">
          <Link className="rd-back mono" to="/">← BACK TO PORTFOLIO</Link>
          <span className="mono dim">© 2026 SOUMYADIP MAITI · CRIMSON PROTOCOL</span>
        </footer>
      </main>
    </div>
  );
}
