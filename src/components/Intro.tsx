import { lazy, Suspense, useEffect, useRef, useState } from "react";
import EnterTransition from "./EnterTransition";

/* The goo button is heavy (WebGL + verlet strands). It loads only on devices
   with a hovering pointer, so phones never download it. */
const VenomButton = lazy(() =>
  import("./VenomButton").then((m) => ({ default: m.VenomButton }))
);

type IntroProps = {
  onEnter: (origin: { x: number; y: number }) => void;
  entering: boolean;
};

const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";

/** Touch devices get a plain pill: the goo needs a hovering pointer. */
function useTouchDevice() {
  const [touch, setTouch] = useState(() => !!window.matchMedia?.(TOUCH_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia?.(TOUCH_QUERY);
    if (!mq) return;
    const onChange = () => setTouch(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return touch;
}

/**
 * Full-screen cinematic opening with the signature Venom button.
 * The button is ECHØ's own VenomButton (goo shader + verlet strands + ghost
 * autoplay hand), mounted with the CRIMSON PROTOCOL palette.
 */
export default function Intro({ onEnter, entering }: IntroProps) {
  const venomRef = useRef<HTMLDivElement>(null);
  const touch = useTouchDevice();
  const onEnterRef = useRef(onEnter);
  onEnterRef.current = onEnter;

  const enter = () => {
    const button = venomRef.current?.querySelector("button");
    const r = button?.getBoundingClientRect();
    onEnterRef.current({
      x: r ? r.left + r.width / 2 : innerWidth / 2,
      y: r ? r.top + r.height / 2 : innerHeight / 2,
    });
  };

  return (
    <div
      className={`intro${entering ? " is-leaving" : ""}`}
      id="intro"
      aria-hidden={entering ? true : undefined}
    >
      <div className="intro-atmos" aria-hidden="true">
        <div className="fine-grid"></div>
        <div className="bloom bloom-top"></div>
        <div className="bloom bloom-bottom"></div>
        <div className="grain"></div>
        <div className="scanline"></div>
      </div>

      <header className="intro-bar">
        <span className="mark"><i></i>SOUMYADIP MAITI</span>
        <span className="mono dim">CRIMSON PROTOCOL <b>/</b> 2026</span>
      </header>

      <main className="intro-stage">
        <p className="intro-eyebrow mono reveal-line"><span className="dot"></span>ACCESS POINT — 01 / 02</p>

        <h1 className="intro-title">
          <span className="line"><span>YOU DIDN'T</span></span>
          <span className="line"><span>JUST LAND HERE.</span></span>
          <span className="line accent"><span>YOU ENTERED MY WORLD.</span></span>
        </h1>

        <p className="intro-sub">
          A studio of one: <strong>Soumyadip Maiti</strong>, AI/ML student,
          builder and creative technologist. No template. No noise. Just the work.
        </p>

        <div className="venom" id="venom" ref={venomRef}>
          {touch ? (
            <button className="venom-btn" id="enter-btn" type="button" onClick={enter}>
              ENTER MY WORLD
              <span className="venom-spark" aria-hidden="true"></span>
            </button>
          ) : (
            <Suspense
              fallback={
                <button className="venom-btn" type="button" onClick={enter}>
                  ENTER MY WORLD
                  <span className="venom-spark" aria-hidden="true"></span>
                </button>
              }
            >
            <VenomButton
              label="ENTER MY WORLD"
              size={64}
              strands={7}
              reach={140}
              bleed={150}
              cursor="glove"
              autoplay
              gooColor="#E52432"
              textColor="#FFFFFF"
              background="transparent"
              advanced={{ shine: "#F4F4F4", shadow: 0 }}
              font={{
                fontFamily: '"Space Grotesk", "Inter", system-ui, sans-serif',
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
              onClick={enter}
            />
            </Suspense>
          )}
        </div>

        <p className="intro-hint mono">Move close. The door is listening.</p>
      </main>

      <footer className="intro-foot mono">
        <span>AI / ML</span>
        <span>WEB</span>
        <span>AI AGENTS</span>
        <span className="dim">SCROLL LOCKED</span>
      </footer>

      {/* The landing page opens like liquid and the portfolio steps forward. */}
      <EnterTransition active={entering} />
    </div>
  );
}
