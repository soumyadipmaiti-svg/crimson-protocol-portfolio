import { lazy, Suspense, useEffect, useState } from "react";

const ClayRobot = lazy(() => import("@/components/originkit/ui/clay-robot"));

/**
 * Page-wide clay robot companion.
 * It appears once the hero has scrolled away, so only one WebGL robot is
 * animating at a time. The clay robot tracks the pointer across the whole
 * document (track="page") and walks along its own floor with alternating
 * steps. It sits in the bottom corner on a page-coloured backdrop, so it reads
 * as a small figure walking on the page rather than a panel.
 */
export default function RobotCompanion() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry) setVisible(!entry.isIntersecting);
      },
      { threshold: 0.35 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="companion">
      <Suspense fallback={null}>
      <ClayRobot
        animate={false}
        colors={{ clay: "#E52432", visor: "#111315", eyes: "#F4F4F4" }}
        background={{ top: "#111315", bottom: "#111315", shadow: "#A81725", shadowDepth: 55 }}
        scale={100}
        response={{ track: "page", headTurn: 8, eyeTravel: 6, followSpeed: 5, hop: 5 }}
        walk
        walkSpeed={3}
        wave
        blink
        glance={3}
        advanced={{
          eyeGlow: 0.8,
          sunAngle: 70,
          sunElevation: 26,
          sunStrength: 1.05,
          skyStrength: 0.85,
          shadowSoftness: 9,
          occlusion: 1,
          gradientCurve: 1.4,
          cameraDistance: 30,
        }}
        style={{ width: "100%", height: "100%" }}
      />
      </Suspense>
    </div>
  );
}
