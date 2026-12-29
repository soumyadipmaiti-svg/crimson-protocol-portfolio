import { useEffect } from "react";

/**
 * Adds the "in" class to every .reveal element as it scrolls into view.
 * Disabled when the visitor prefers reduced motion or when `active` is false.
 */
export function useReveal(active: boolean, deps: unknown[] = []) {
  useEffect(() => {
    if (!active) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (reduce) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
    els.forEach((el) => io.observe(el));
    requestAnimationFrame(() => {
      els.forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.top < innerHeight * 0.94) el.classList.add("in");
      });
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, ...deps]);
}

export function useMediaQuery(query: string) {
  // Simple synchronous getter is enough for one-off layout props; no listener
  // is needed because these values are read on mount and on resize.
  return typeof window !== "undefined" ? window.matchMedia(query).matches : false;
}
