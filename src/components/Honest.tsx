import { useCallback, useEffect, useRef, useState } from "react";

/** Hidden "LET'S BE HONEST" discovery: footer trigger + full-screen reflection overlay. */
export default function Honest() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  const openHonest = () => {
    const trigger = triggerRef.current;
    const overlay = overlayRef.current;
    if (!trigger || !overlay) return;
    const r = trigger.getBoundingClientRect();
    overlay.style.setProperty("--hx", `${r.left + r.width / 2}px`);
    overlay.style.setProperty("--hy", `${r.top + r.height / 2}px`);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setOpen(true);
  };

  const closeHonest = useCallback(() => {
    // Move focus out of the dialog first, so it is never inside aria-hidden content.
    triggerRef.current?.focus({ preventScroll: true });
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("honest-open");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), reduce ? 0 : 420);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeHonest();
        return;
      }
      if (e.key === "Tab" && overlayRef.current) {
        const f = Array.from(overlayRef.current.querySelectorAll<HTMLElement>("button, a[href]")).filter(
          (el) => el.getClientRects().length > 0
        );
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || !overlayRef.current.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !overlayRef.current.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("honest-open");
    };
  }, [open, closeHonest]);

  return (
    <>
      {/* Quiet trigger near the footer */}
      <div className="honest-peek reveal">
        <p className="mono dim">P.S. — A THOUGHT THAT NEEDED ITS OWN SPACE</p>
        <button
          className="honest-trigger"
          id="honest-trigger"
          type="button"
          aria-haspopup="dialog"
          aria-controls="honest"
          ref={triggerRef}
          onClick={openHonest}
        >
          <span className="mono">LET'S BE HONEST</span>
          <i aria-hidden="true">↗</i>
        </button>
      </div>

      <div
        className={`honest${open ? " open" : ""}`}
        id="honest"
        role="dialog"
        aria-modal="true"
        aria-labelledby="honest-title"
        aria-describedby="honest-statement"
        aria-hidden={!open}
        ref={overlayRef}
      >
        <div className="honest-atmos" aria-hidden="true">
          <div className="fine-grid"></div>
          <div className="honest-bloom"></div>
          <div className="grain"></div>
        </div>

        <header className="honest-bar">
          <span className="mono mark"><i></i>OFF THE RECORD</span>
          <button className="honest-close mono" id="honest-close" type="button" ref={closeRef} onClick={closeHonest}>
            ← BACK TO PORTFOLIO
          </button>
        </header>

        <div className="honest-scroll" id="honest-scroll" ref={scrollRef} tabIndex={-1}>
          <article className="honest-body">
            <p className="honest-label mono h-reveal" style={{ "--d": 0 } as React.CSSProperties}>
              A thought that needed its own space.
            </p>

            <h2 className="honest-title" id="honest-title">
              <span className="h-line"><span>Let's</span></span>
              <span className="h-line accent"><span>be honest.</span></span>
            </h2>

            <p className="honest-statement h-reveal" id="honest-statement" style={{ "--d": 2 } as React.CSSProperties}>
              We have access to some of the most powerful tools humanity has ever
              created. Yet, many of us are still figuring out how to use them properly.
            </p>

            <div className="honest-paras">
              <p className="h-reveal" style={{ "--d": 3 } as React.CSSProperties}>
                AI can write your code, explain complicated concepts, generate ideas,
                and help you build things that once seemed impossible.
              </p>
              <p className="honest-catch h-reveal" style={{ "--d": 4 } as React.CSSProperties}>But here's the catch.</p>
              <p className="h-reveal" style={{ "--d": 5 } as React.CSSProperties}>
                Getting an answer isn't the same as understanding it. Generating code
                isn't the same as knowing how it works. And copying an AI response
                isn't the same as learning something.
              </p>
              <p className="h-reveal" style={{ "--d": 6 } as React.CSSProperties}>
                The real advantage belongs to people who know how to think <strong>WITH</strong> AI,
                not just depend <strong>ON</strong> it.
              </p>
            </div>

            <p className="honest-highlight h-reveal" style={{ "--d": 7 } as React.CSSProperties}>
              AI should make you <em>more capable</em>, not <em>more dependent</em>.
            </p>

            <div className="honest-closing">
              <p className="h-reveal" style={{ "--d": 8 } as React.CSSProperties}>
                I'm not here to pretend I know everything. I'm here to learn,
                experiment, question, build, and use every tool available to become
                better at what I do.
              </p>
              <p className="h-reveal" style={{ "--d": 9 } as React.CSSProperties}>
                Because the future won't belong to people who simply use AI.
              </p>
              <p className="honest-final h-reveal" style={{ "--d": 10 } as React.CSSProperties}>
                It will belong to people who know what to do with it.
              </p>
            </div>

            <button
              className="btn btn-line honest-back h-reveal"
              id="honest-back"
              type="button"
              ref={backRef}
              style={{ "--d": 11 } as React.CSSProperties}
              onClick={closeHonest}
            >
              ← Back to the portfolio
            </button>
          </article>
        </div>
      </div>
    </>
  );
}
