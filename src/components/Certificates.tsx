import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CERTIFICATES, type Certificate } from "../data/portfolio";

/* The bookshelf is the heaviest interactive component; load it on its own. */
const BookshelfCoverFlip = lazy(() => import("@/components/originkit/ui/bookshelf-cover-flip"));

const SHELF_ADVANCED = {
  openMs: 460,
  closeMs: 560,
  holdMs: 4200,
  idleMs: 3000,
  autoPlay: true,
  coverScale: 118,
  coverAspect: 69,
  gap: 3,
  heightJitter: 0,
  rowOffset: 0,
  lift: 4,
  tilt: 8,
  shadowOpacity: 55,
  starColor: "#E52432",
};

/** Mirrors the bookshelf's public geometry so a click on a rendered book can be
 *  mapped back to its certificate without editing the Originkit component. */
function hitTestBook(
  x: number,
  y: number,
  openIndex: number,
  W: number,
  H: number,
  n: number,
  size: number
): number {
  if (!W || !H || !n) return -1;
  const k = SHELF_ADVANCED.coverScale / 100;
  const sw0 = (size * 14) / 100;
  const cw0 = (size * SHELF_ADVANCED.coverAspect) / 100;
  const gap0 = (size * SHELF_ADVANCED.gap) / 100;
  const rowOpen0 = (n - 1) * (sw0 + gap0) + k * cw0;
  const hsMax = Math.min((W * 0.9) / Math.max(1e-6, rowOpen0 / size), (H * 0.82) / k);
  const hsDef = Math.min(440, hsMax * 0.82);
  const hs = size <= 440 ? (size * hsDef) / 440 : hsDef + (hsMax - hsDef) * Math.min(1, (size - 440) / 360);
  const fit = hs / size;
  const sw = sw0 * fit, cw = cw0 * fit, gap = gap0 * fit;
  const rowOpenW = rowOpen0 * fit;
  const startX = (W - rowOpenW) / 2;
  const floorY = H / 2 + (hs * k) / 2;
  const inBand = y >= floorY - hs * k * 1.12 && y <= floorY + hs * 0.1;
  if (!inBand) return -1;
  let sx = startX;
  for (let i = 0; i < n; i++) {
    const e = i === openIndex ? 1 : 0;
    const th = (e * Math.PI) / 2;
    const m = 1 + (k - 1) * e;
    const w = m * (sw * Math.cos(th) + cw * Math.sin(th));
    if (x >= sx - gap / 2 && x <= sx + w + gap / 2) return i;
    sx += w + gap;
  }
  return -1;
}

function CertificateModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button, a[href]"));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="cert-modal" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cert-dialog" role="dialog" aria-modal="true" aria-labelledby="cert-modal-title" ref={dialogRef}>
        <button className="cert-close mono" type="button" onClick={onClose} ref={closeRef} aria-label="Close certificate and return to the bookshelf">
          ← BACK TO BOOKSHELF
        </button>
        <div className="cert-dialog-img">
          <img
            src={cert.image}
            alt={`${cert.title} certificate from ${cert.issuer}`}
            width={1123}
            height={794}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="cert-dialog-meta">
          <span className="mono sec-index">CERTIFICATE — {cert.issuer.toUpperCase()}</span>
          <h3 id="cert-modal-title">{cert.title}</h3>
          <dl className="cert-facts">
            <div><dt className="mono">ISSUED BY</dt><dd>{cert.issuer}</dd></div>
            <div><dt className="mono">DATE</dt><dd>{cert.date}</dd></div>
            {cert.credentialId && (
              <div><dt className="mono">CREDENTIAL ID</dt><dd className="cert-id">{cert.credentialId}</dd></div>
            )}
          </dl>
          <div className="cert-dialog-links">
            {cert.pdf && (
              <a className="btn btn-solid" href={cert.pdf} target="_blank" rel="noopener noreferrer">
                Open certificate PDF ↗
              </a>
            )}
            {cert.verifyUrl && (
              <a className="btn btn-line" href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">
                Verify certificate ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Certificate library: Originkit Bookshelf Cover Flip plus an accessible book list and viewer. */
export default function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [compact, setCompact] = useState(() => (typeof window !== "undefined" ? window.innerWidth < 720 : false));
  const stageRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(-1);
  const openIndexRef = useRef(-1);

  useEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 720);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const size = compact ? 300 : 380;

  const books = useMemo(
    () =>
      CERTIFICATES.map((c) => ({
        title: c.bookTitle,
        subtitle: c.bookSubtitle,
        label: c.bookLabel,
        spineColor: c.spineColor,
        textColor: c.textColor,
        coverColor: c.coverColor,
      })),
    []
  );

  const locate = useCallback(
    (clientX: number, clientY: number, guessOpen: number) => {
      const stage = stageRef.current;
      if (!stage) return -1;
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return -1;
      const x = ((clientX - r.left) / r.width) * r.width;
      const y = ((clientY - r.top) / r.height) * r.height;
      const n = CERTIFICATES.length;
      const W = r.width, H = r.height;
      // Try the layout where the previously hovered book is open, then closed, then each other open book.
      const candidates = [guessOpen, -1];
      for (let i = 0; i < n; i++) if (i !== guessOpen) candidates.push(i);
      for (const open of candidates) {
        const hit = hitTestBook(x, y, open, W, H, n, size);
        if (hit >= 0) return hit;
      }
      return -1;
    },
    [size]
  );

  const onStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const hit = locate(e.clientX, e.clientY, hoverRef.current);
    if (hit >= 0) {
      hoverRef.current = hit;
      openIndexRef.current = hit;
    }
  };

  const onStageLeave = () => {
    hoverRef.current = -1;
    openIndexRef.current = -1;
  };

  const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const hit = locate(e.clientX, e.clientY, hoverRef.current >= 0 ? hoverRef.current : openIndexRef.current);
    if (hit >= 0 && CERTIFICATES[hit]) setSelected(CERTIFICATES[hit]);
  };

  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section className="section certificates-section" id="certificates" aria-labelledby="certificates-title">
      <header className="sec-head reveal">
        <span className="mono sec-index">05 — CERTIFICATES</span>
        <h2 id="certificates-title">The library.<br /><em>Open a book.</em></h2>
        <p className="services-lead">
          Two certificates, two books. Hover a book to flip its cover, then click
          it to read the real certificate, issuer, date and credential ID.
        </p>
      </header>

      <div className="shelf-panel reveal">
        <div
          className="shelf-stage"
          ref={stageRef}
          onPointerMove={onStageMove}
          onPointerEnter={onStageMove}
          onPointerLeave={onStageLeave}
          onClick={onStageClick}
          role="group"
          aria-label="Interactive certificate bookshelf. Click a book to open its certificate."
        >
          <Suspense fallback={<div className="skeleton shelf-skeleton" aria-hidden="true" />}>
          <BookshelfCoverFlip
            books={books}
            background="#111315"
            monogram="SM"
            size={size}
            spineWidth={14}
            speed={50}
            imageFit="full"
            font={{
              fontFamily: "Space Grotesk",
              variant: "Regular",
              fontWeight: 500,
              fontSize: 16,
              lineHeight: "1em",
              letterSpacing: "0em",
              textAlign: "left",
            }}
            spineWeight={600}
            advanced={SHELF_ADVANCED}
            style={{ width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
          />
          </Suspense>
        </div>
        <p className="shelf-hint mono">HOVER TO FLIP · CLICK A BOOK TO OPEN ITS CERTIFICATE</p>
      </div>

      {/* Accessible, data-driven book list: works for touch and keyboard visitors too. */}
      <ul className="cert-list" aria-label="Certificate list">
        {CERTIFICATES.map((c, i) => (
          <li key={c.id} className="reveal">
            <button className="cert-list-btn" type="button" onClick={() => setSelected(c)}>
              <span className="mono cert-list-index">{String(i + 1).padStart(2, "0")}</span>
              <span className="cert-list-copy">
                <strong>{c.title}</strong>
                <small className="mono">{c.issuer} · {c.date}</small>
              </span>
              <span className="cert-list-arrow" aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ul>

      {selected && <CertificateModal cert={selected} onClose={closeModal} />}
    </section>
  );
}
