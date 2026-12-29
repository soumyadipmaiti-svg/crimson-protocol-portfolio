import { useEffect, useRef, useState } from "react";

const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

type NavId = (typeof NAV_SECTIONS)[number]["id"];

/**
 * Compact top navigation.
 * Sticky at the top, narrower than the page, with smooth section jumps and
 * scroll-spy. On phones the links fold into a two-column sheet so nothing
 * gets cramped; the sheet closes on link click, Escape and outside click.
 */
export default function TopNav() {
  const [active, setActive] = useState<NavId>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shellRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  /* Scroll spy: seven reads per scroll frame, no cached offsets that can go stale. */
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);
      const line = window.innerHeight * 0.32;
      let current: NavId = NAV_SECTIONS[0].id;
      for (const s of NAV_SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - line <= 0) current = s.id;
      }
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 8) {
        current = NAV_SECTIONS[NAV_SECTIONS.length - 1].id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onScroll) : null;
    ro?.observe(document.body);
    update();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro?.disconnect();
    };
  }, []);


  /* Close the mobile sheet on Escape or a click outside the bar. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: NavId) => {
    e.preventDefault();
    setOpen(false);
    setActive(id);
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", id === "home" ? location.pathname : `#${id}`);
  };

  return (
    <header
      className={`topnav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
      ref={shellRef}
    >
      <nav className="topnav-bar" aria-label="Main">
        <a className="nav-brand" href="#home" onClick={(e) => go(e, "home")}>
          <i aria-hidden="true"></i>
          SM<span className="brand-dot">.</span>
        </a>

        <ul className="nav-links" id="nav-links">
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={active === s.id ? "is-active" : undefined}
                aria-current={active === s.id ? "true" : undefined}
                onClick={(e) => go(e, s.id)}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <span className="nav-status mono">
          <i aria-hidden="true"></i>OPEN TO WORK
        </span>

        <button
          className="nav-toggle"
          type="button"
          ref={toggleRef}
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </nav>
    </header>
  );
}
