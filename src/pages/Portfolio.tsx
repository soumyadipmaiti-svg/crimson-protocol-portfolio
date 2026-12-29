import { useCallback, useEffect, useRef, useState } from "react";
import Intro from "../components/Intro";
import TopNav from "../components/TopNav";
import RobotCompanion from "../components/RobotCompanion";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Certificates from "../components/Certificates";
import Services from "../components/Services";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Honest from "../components/Honest";
import Footer from "../components/Footer";
import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { SITE } from "../data/site";
import { ENTER_MS } from "../components/EnterTransition";

/** Single-page portfolio with the cinematic intro, top navigation and the clay robot companion. */
export default function Portfolio() {
  const [entered, setEntered] = useState(false);
  const [entering, setEntering] = useState(false);
  const enteringRef = useRef(false);
  const timerRef = useRef(0);

  useEffect(() => {
    document.body.classList.add("locked");
    document.body.classList.remove("entering", "entered");
    return () => {
      window.clearTimeout(timerRef.current);
      document.body.classList.remove("locked", "entering", "entered");
      document.body.style.removeProperty("--ox");
      document.body.style.removeProperty("--oy");
    };
  }, []);

  const handleEnter = useCallback((origin: { x: number; y: number }) => {
    if (enteringRef.current) return;
    enteringRef.current = true;
    setEntering(true);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.setProperty("--ox", `${origin.x}px`);
    document.documentElement.style.setProperty("--oy", `${origin.y}px`);
    document.body.classList.add("entering");
    timerRef.current = window.setTimeout(
      () => {
        document.body.classList.remove("locked", "entering");
        document.body.classList.add("entered");
        document.body.classList.remove("entering");
        setEntered(true);
        setEntering(false);
        window.scrollTo(0, 0);
      },
      reduce ? 50 : ENTER_MS
    );
  }, []);

  useReveal(entered);
  usePageMeta({ title: SITE.title, description: SITE.description, path: "/" });

  return (
    <>
      {!entered && <Intro onEnter={handleEnter} entering={entering} />}

      <div className="site" id="site" aria-hidden={!entered}>
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <Services />
          <Experience />
          <Contact />
        </main>

        <Honest />
        <Footer />
      </div>

      {entered && <TopNav />}
      {entered && <RobotCompanion />}
    </>
  );
}
