import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CONTACT } from "../data/portfolio";

/* The QR component is only needed once a visitor opens the scanner. */
const WhatsAppQR = lazy(() => import("./WhatsAppQR"));

/**
 * Hidden WhatsApp line.
 * The page shows an invitation only ("Want to connect? Tap here"). The QR
 * scanner lives in a dialog, and the number itself is never printed — it is
 * only visible inside WhatsApp after the scan or link.
 */
export default function ConnectInvite() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;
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
      triggerRef.current?.focus();
    };
  }, [open, close]);

  return (
    <>
      <div className="connect-invite">
        <span className="mono connect-invite-kicker">WHATSAPP — PRIVATE LINE</span>
        <p className="connect-invite-head">Want to connect?</p>
        <p className="connect-invite-copy">
          Tap here to open the scanner. The number stays hidden until you open
          WhatsApp.
        </p>
        <button
          ref={triggerRef}
          className="btn btn-solid connect-invite-btn"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Want to connect? Tap here to open the WhatsApp scanner"
          onClick={() => setOpen(true)}
        >
          Tap here
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {open &&
        createPortal(
          <div
            className="connect-overlay"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              className="connect-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              ref={dialogRef}
            >
              <button
                ref={closeRef}
                className="connect-close mono"
                type="button"
                aria-label="Close WhatsApp scanner"
                onClick={close}
              >
                ×
              </button>

              <span className="mono sec-index">WHATSAPP SCANNER</span>
              <h3 id={titleId}>Want to connect?</h3>
              <p className="connect-dialog-copy">
                Scan this code with your phone camera, or open the WhatsApp
                link. The number is only shown inside WhatsApp.
              </p>

              <div className="connect-dialog-grid">
                <div className="connect-qr">
                  <Suspense fallback={<div className="skeleton qr-skeleton" aria-hidden="true" />}>
                    <WhatsAppQR />
                  </Suspense>
                </div>
                <div className="connect-dialog-side">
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
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                  <p className="connect-dialog-note mono">
                    THE NUMBER IS NOT PRINTED ON THIS SITE. IT APPEARS ONLY IN WHATSAPP.
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
