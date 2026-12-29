import { lazy, Suspense, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { CONTACT } from "../data/portfolio";

const WhatsAppQR = lazy(() => import("./WhatsAppQR"));

type Props = { onClose: () => void };

/**
 * The complete "real developer" experience, revealed only from the About
 * teaser. It is a dialog over the page: the portfolio stays mounted and keeps
 * its scroll position underneath.
 */
export default function RealDeveloperOverlay({ onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.getClientRects().length > 0);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div
      className="realdev-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="realdev-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <header className="realdev-bar">
          <span className="mono mark">
            <i aria-hidden="true"></i>OFF THE RECORD — THE REAL ONE
          </span>
          <button
            className="realdev-close mono"
            type="button"
            ref={closeRef}
            onClick={onClose}
            aria-label="Close the real developer experience"
          >
            CLOSE ✕
          </button>
        </header>

        <div className="realdev-scroll">
          <div className="realdev-body">
            {/* Identity */}
            <div className="realdev-identity">
              <p className="mono sec-index">IDENTITY — 01</p>
              <h2 className="realdev-name">SOUMYADIP MAITI</h2>
              <p className="realdev-role mono">
                AI/ML DEVELOPER <b>|</b> CREATIVE TECHNOLOGIST
              </p>
              <p className="realdev-quote">
                “Building ideas, experimenting with technology, and turning
                curiosity into code.”
              </p>
            </div>

            {/* Main heading */}
            <h3 className="realdev-heading" id={titleId}>
              <span className="realdev-line"><span>The developer.</span></span>
              <span className="realdev-line accent"><span>Currently building.</span></span>
            </h3>

            <p className="realdev-desc">
              This is my developer identity: a thinker at a laptop, curiosity
              switched on and the next idea already loading. The statue thinks.
              The code ships.
            </p>

            {/* Visual + status */}
            <div className="realdev-grid">
              <figure className="realdev-figure">
                <picture>
                  <source type="image/avif" srcSet="/images/developer-statue.avif" />
                  <img
                    src="/images/developer-statue.webp"
                    alt="A classical stone statue deep in thought, typing on a glowing laptop with the word DEVELOPER behind it"
                    width={735}
                    height={919}
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <figcaption className="mono">FIG. 04 — THE DEVELOPER / DEEP IN THE BUILD ZONE</figcaption>
              </figure>

              <div className="realdev-status">
                <p className="realdev-status-head">
                  THE DEVELOPER IS CURRENTLY OFFLINE...
                  <br />
                  <em>KIND OF.</em>
                </p>
                <p className="realdev-lead">Actually, he's busy building something new. ☕</p>
                <p>
                  Currently debugging life, experimenting with AI, turning random
                  ideas into code, and occasionally wondering why the code worked
                  five minutes ago.
                </p>
                <p className="realdev-indicator mono">
                  <span className="realdev-pulse" aria-hidden="true"></span>
                  STATUS: DEEP IN THE BUILD ZONE.
                </p>
                <p className="realdev-note">
                  No promises on response time. Great ideas are always welcome,
                  though.
                </p>
              </div>
            </div>

            {/* Contact */}
            <section className="realdev-contact" aria-labelledby="realdev-contact-title">
              <p className="mono sec-index">DIRECT LINE — SCAN OR TAP</p>
              <h4 id="realdev-contact-title">LET'S CONNECT.</h4>
              <div className="realdev-contact-grid">
                <div className="connect-qr">
                  <Suspense fallback={<div className="skeleton qr-skeleton" aria-hidden="true" />}>
                    <WhatsAppQR />
                  </Suspense>
                  <p className="mono realdev-qr-note">SCAN WITH YOUR PHONE CAMERA</p>
                </div>
                <div className="realdev-contact-side">
                  <p className="wa-warning mono" role="note">
                    <span aria-hidden="true">⚠</span> WHATSAPP ONLY — CALLS AND SMS ARE NOT AVAILABLE.
                  </p>
                  <a
                    className="btn btn-solid wa-btn"
                    href={CONTACT.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open WhatsApp
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  <p className="realdev-side-note mono">
                    QR CODE BY THE ORIGINKIT QR CODE ASSEMBLE COMPONENT. THE SAME
                    LINE OPENS IN WHATSAPP.
                  </p>
                </div>
              </div>
            </section>

            <footer className="realdev-foot">
              <button className="btn btn-line" type="button" onClick={onClose}>
                ← Back to the portfolio
              </button>
              <span className="mono dim">STAY CURIOUS. SHIP THE THING.</span>
            </footer>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
