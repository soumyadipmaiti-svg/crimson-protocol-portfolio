import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import RealDeveloperOverlay from "./RealDeveloperOverlay";

/* The badge runs a physics canvas. It lives in its own chunk so the first
   paint does not carry it; a plain portrait shows until it is ready. */
const SwingingLanyardBadge = lazy(
  () => import("@/components/originkit/ui/swinging-lanyard-badge")
);

const TEASER_KEY = "crimson:realOneTeaserDismissed";

/**
 * About section: the story on one side, the developer statue on the other.
 * The "real one" invitation is a separate floating card under the statue, so
 * nothing sits on the image. It opens a full overlay, never a new tab, and
 * stays dismissed once the visitor closes it.
 */
export default function About() {
  const [teaserVisible, setTeaserVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [badgeSize, setBadgeSize] = useState(300);
  const [badgeLift, setBadgeLift] = useState(0);
  const visualRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLElement>(null);

  // The badge hangs from the "02 — ABOUT" line on wide screens; on phones
  // the visual sits above the heading, so it stays in place.
  useEffect(() => {
    const visual = visualRef.current;
    const head = document.querySelector<HTMLElement>("#about .sec-head");
    if (!visual || !head) return;
    const measure = () => {
      const v = visual.getBoundingClientRect();
      const h = head.getBoundingClientRect();
      // Only when the visual sits in the right column, beside the story.
      const twoColumn = v.left > h.left + 120;
      const gap = Math.round(v.top - h.top - 10);
      setBadgeLift(twoColumn && gap > 0 ? gap : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(visual);
    ro.observe(head);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // The badge is drawn on a canvas, so its card size follows the frame width.
  useEffect(() => {
    const el = badgeRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      if (!w) return;
      setBadgeSize(Math.round(Math.max(168, Math.min(330, w * 0.8))));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    try {
      if (localStorage.getItem(TEASER_KEY) === "1") {
        setDismissed(true);
        return;
      }
    } catch {
      /* storage can be blocked; the teaser still works for this visit */
    }
    const el = visualRef.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => setTeaserVisible(true), 900);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    setTeaserVisible(false);
    setDismissed(true);
    try {
      localStorage.setItem(TEASER_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const closeOverlay = useCallback(() => setOverlayOpen(false), []);

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <header className="sec-head reveal">
        <span className="mono sec-index">02 — ABOUT</span>
        <h2 id="about-title">
          I learn by building.
          <br />
          <em>Then I build again.</em>
        </h2>
      </header>

      <div className="about-grid">
        <div className="about-story reveal">
          <p className="about-big">
            I'm Soumyadip, a 1st year AI/ML student. I love building cool things
            by pairing my own ideas with AI agents.
          </p>
          <p className="muted">
            I'm learning how every line works as I build. That means I read the
            code, break it, fix it and understand it before I claim it. My focus
            is where AI meets the web: useful tools, honest interfaces and
            products people can actually open and use.
          </p>
          <p className="muted">
            My philosophy is simple: stay curious, ship the thing, explain every
            line. No black boxes I can't defend.
          </p>

          <div className="about-facts">
            <div className="fact">
              <span className="mono">NOW</span>
              <ul className="chips">
                <li>AI / ML</li>
                <li>Web development</li>
                <li>Using AI agents</li>
              </ul>
            </div>
            <div className="fact">
              <span className="mono">CORE SKILLS</span>
              <ul className="chips">
                <li>Python</li>
                <li>React.js</li>
                <li>JavaScript</li>
                <li>HTML</li>
                <li>CSS</li>
              </ul>
            </div>
            <div className="fact">
              <span className="mono">OPEN TO</span>
              <p className="fact-text">Internships · Hackathons · Freelance work</p>
            </div>
          </div>

          <a className="about-cert-link mono" href="#certificates">
            OPEN THE CERTIFICATE LIBRARY ↓
          </a>
        </div>

        <div className="about-visual reveal" ref={visualRef}>
          {/* The developer portrait hangs as a swinging lanyard badge. */}
          <figure
            ref={badgeRef}
            className="dev-badge-frame"
            style={{ marginTop: badgeLift ? -badgeLift : 0 }}
            role="img"
            aria-label="A swinging lanyard badge that holds the developer portrait: a classical stone statue deep in thought, typing on a glowing laptop with the word DEVELOPER behind it"
          >
            <Suspense
              fallback={
                <img
                  className="dev-badge-fallback"
                  src="/images/developer-statue.webp"
                  alt=""
                  width={600}
                  height={750}
                  decoding="async"
                />
              }
            >
            <SwingingLanyardBadge
              background="transparent"
              strapColor="#5B2331"
              cardColor="#EDE6E3"
              image="/images/developer-statue.webp"
              size={badgeSize}
              ropeLength={26}
              gravity={50}
              damping={48}
              speed={50}
              advanced={{
                strapSpread: 92,
                strapWidth: 15,
                clipLength: 78,
                clipColor: "#C3BDC6",
                holderWidth: 86,
                holderRadius: 11,
                holderColor: "#F7F4F2",
                insertTop: 60,
                insertMargin: 12,
                gloss: 42,
                grain: 7,
                vignette: 12,
                shadowOpacity: 58,
                shadowBlur: 26,
                shadowX: 12,
                shadowY: 18,
              }}
              style={{ width: "100%", height: "100%", minWidth: 0, minHeight: 0, touchAction: "pan-y" }}
            />
            </Suspense>
          </figure>

          <p className="statue-cap mono">
            FIG. 02 — THE DEVELOPER. A THINKER AT A LAPTOP, CURIOSITY SWITCHED ON. DRAG THE BADGE.
          </p>

          {teaserVisible && !dismissed && (
            <div className="dev-teaser" role="group" aria-label="The real developer invitation">
              <button
                className="dev-teaser-open"
                type="button"
                aria-haspopup="dialog"
                aria-expanded={overlayOpen}
                onClick={() => setOverlayOpen(true)}
              >
                <span className="dev-teaser-kicker mono">SIGNAL DETECTED</span>
                <strong>
                  WANT TO KNOW THE REAL ONE? <span aria-hidden="true">👀</span>
                </strong>
                <small>There's more behind the code...</small>
                <span className="dev-teaser-arrow" aria-hidden="true">↗</span>
              </button>
              <button
                className="dev-teaser-close"
                type="button"
                aria-label="Dismiss this invitation"
                onClick={dismiss}
              >
                ×
              </button>
            </div>
          )}
        </div>
      </div>

      {overlayOpen && <RealDeveloperOverlay onClose={closeOverlay} />}
    </section>
  );
}
