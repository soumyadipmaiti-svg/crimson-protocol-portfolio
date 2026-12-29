import { useEffect, useRef, useState } from "react";
import FrostGlassCard from "@/components/originkit/ui/frost-glass-card";

const PROFILE_IMAGE = "/images/profile.jpg";

/**
 * Profile portrait wrapped around the Originkit Frost Glass Card.
 * The photo comes from /public/images/profile.jpg — replace that file with a
 * real portrait and this card updates everywhere on its own.
 * Pointer, touch and keyboard (focus + arrow keys) can all thaw the glass.
 */
export default function FrostPortrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(340);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => setWidth(Math.max(220, Math.min(344, el.clientWidth - 24)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardW = Math.round(width);
  const cardH = Math.round(cardW * 1.28);

  /* Translate keyboard focus and arrow keys into the pointer events the
     Originkit card listens to. The component source is untouched. */
  const fire = (type: "pointerover" | "pointermove" | "pointerout", x: number, y: number) => {
    const card = cardRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const cx = r.left + Math.max(0.1, Math.min(0.9, x)) * r.width;
    const cy = r.top + Math.max(0.1, Math.min(0.9, y)) * r.height;
    const init: PointerEventInit = {
      bubbles: type === "pointerout",
      clientX: cx,
      clientY: cy,
      pointerType: "mouse",
    };
    if (type === "pointerout") init.relatedTarget = document.body;
    card.dispatchEvent(new PointerEvent(type, init));
  };

  const pos = useRef({ x: 0.5, y: 0.5 });

  const onFocus = () => {
    pos.current = { x: 0.5, y: 0.5 };
    fire("pointerover", 0.5, 0.5);
  };
  const onBlur = () => fire("pointerout", 0.5, 0.5);
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 0.18 : 0.09;
    let moved = true;
    if (e.key === "ArrowLeft") pos.current.x -= step;
    else if (e.key === "ArrowRight") pos.current.x += step;
    else if (e.key === "ArrowUp") pos.current.y -= step;
    else if (e.key === "ArrowDown") pos.current.y += step;
    else moved = false;
    if (!moved) return;
    e.preventDefault();
    pos.current.x = Math.max(0.08, Math.min(0.92, pos.current.x));
    pos.current.y = Math.max(0.08, Math.min(0.92, pos.current.y));
    fire("pointerover", pos.current.x, pos.current.y);
    fire("pointermove", pos.current.x, pos.current.y);
  };

  return (
    <figure className="frost-portrait reveal" ref={wrapRef}>
      <div
        className="frost-shell"
        tabIndex={0}
        role="img"
        aria-label="Interactive profile portrait of Soumyadip Maiti. Move the pointer, tap, or use the arrow keys to clear the frosted glass."
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
      >
        <div ref={cardRef} className="frost-card-host">
          <FrostGlassCard
            image={{ src: PROFILE_IMAGE, alt: "Portrait of Soumyadip Maiti" }}
            title=""
            description=""
            cardWidth={cardW}
            cardHeight={cardH}
            blur={30}
            reach={Math.round(cardW * 0.34)}
            tint="rgba(229, 36, 50, 0.18)"
            rounded={9}
            textColor="#F4F4F4"
            subColor="#A0A4AA"
            transition={{ type: "spring", bounce: 0.22, damping: 26, stiffness: 210, mass: 1 }}
          />
        </div>
        <span className="corner c1" aria-hidden="true"></span>
        <span className="corner c2" aria-hidden="true"></span>
        <span className="corner c3" aria-hidden="true"></span>
        <span className="corner c4" aria-hidden="true"></span>
      </div>
      <figcaption className="mono">
        FIG. 02 — PROFILE / HOVER, FOCUS OR TAP TO THAW THE GLASS
      </figcaption>
      <p className="frost-note mono">
        PHOTO SOURCE: <code>/public/images/profile.jpg</code> — REPLACE THAT FILE WITH YOUR REAL PHOTO.
      </p>
    </figure>
  );
}
