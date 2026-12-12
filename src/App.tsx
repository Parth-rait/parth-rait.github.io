import { useCallback, useEffect, useRef, useState } from "react";
import type { Experience } from "./lib/stage";
import type { SectionName } from "./lib/ui";
import { Nav, type NavTarget } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Panel } from "./components/Panel";
import { Labels } from "./components/Labels";
import { Final } from "./components/Final";
import { Portfolio, type PortfolioSection } from "./components/Portfolio";
import styles from "./App.module.css";

const INSIDE = {
  eyebrow: "How I build",
  title: <>Seven layers. <br />One system.</>,
};
const VIBE_ROW = {
  eyebrow: "The loop",
  title: <>Four keys for the <br />way <em>I build now.</em></>,
  body: "Prompt, talk, reject, accept: I specify with models, argue with them, and accept only what survives a test.",
};
const ACCEPT = {
  eyebrow: "The accept key",
  title: <>The most-<br />pressed key <br /><em>is evidence.</em></>,
  body: "Every number on this site comes from a simulator, a measurement or a cited source, with controls and frozen rules, and the misses reported next to the hits.",
};

// The page is two acts. Act one: one fixed WebGL canvas (the keyboard) under
// one fixed layer of copy, driven by the scroll of a tall empty spacer
// (src/lib/scroll.ts). Act two: the portfolio, in normal flow after it.
export function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const hero = useRef<HTMLElement>(null);
  const cue = useRef<HTMLSpanElement>(null);
  const inside = useRef<HTMLElement>(null);
  const vibe = useRef<HTMLElement>(null);
  const key = useRef<HTMLElement>(null);
  const final = useRef<HTMLElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const spacer = useRef<HTMLElement>(null);
  const experience = useRef<Experience | null>(null);
  const [story, setStory] = useState<SectionName | null>("overview");
  const [section, setSection] = useState<PortfolioSection | null>(null);
  const [solidNav, setSolidNav] = useState(false);
  const [inPortfolio, setInPortfolio] = useState(false);

  // over the portfolio the nav needs a real backdrop, not the story's fade;
  // the project bar under it needs to know how tall it is
  useEffect(() => {
    const check = () => {
      const end = spacer.current?.offsetHeight ?? 0;
      setSolidNav(scrollY > end - 80);
      setInPortfolio(scrollY > end - innerHeight * 0.5);
      if (nav.current) document.documentElement.style.setProperty("--nav-h", `${nav.current.offsetHeight}px`);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    return () => {
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    const cancelled = new AbortController();
    // three.js and the post-processing load in their own chunk
    import("./lib/stage")
      .then(({ startExperience }) =>
        startExperience({
          canvas: canvas.current!,
          ui: {
            veil: veil.current!,
            nav: nav.current!,
            hero: hero.current!,
            scrollCue: cue.current!,
            inside: inside.current!,
            vibeCopy: vibe.current!,
            keyCopy: key.current!,
            final: final.current!,
            labels: labels.current!,
            spacer: spacer.current!,
          },
          onSection: setStory,
          cancelled: cancelled.signal,
        }),
      )
      .then((exp) => {
        if (cancelled.signal.aborted) exp?.dispose();
        else experience.current = exp;
      })
      .catch((err: unknown) => {
        // no WebGL, or the textures didn't load: keep the portfolio usable
        if (cancelled.signal.aborted) return;
        console.warn("3D experience unavailable:", err);
        document.body.classList.remove("is-locked");
        document.body.classList.add("no-gl");
        veil.current!.style.display = "none";
        canvas.current!.style.display = "none";
        nav.current!.style.opacity = "1";
        hero.current!.style.opacity = "1";
        cue.current!.style.display = "none";
      });
    return () => {
      cancelled.abort();
      experience.current?.dispose();
      experience.current = null;
    };
  }, []);

  const go = useCallback((name: NavTarget) => {
    if (name === "overview" || name === "inside") {
      if (experience.current) experience.current.goToSection(name);
      else scrollTo({ top: 0 });
      return;
    }
    const el = document.getElementById(name);
    if (!el) return;
    experience.current?.skipIntro();
    // within the portfolio, glide; from the story, jump (gliding would race
    // the whole 3D timeline past in a second)
    const inPortfolio = scrollY > (spacer.current?.offsetHeight ?? 0) - innerHeight;
    el.scrollIntoView({ behavior: inPortfolio ? "smooth" : "instant" });
    history.replaceState(null, "", `#${name}`);
  }, []);

  // once the portfolio fills the screen the story's sections no longer apply
  const active: NavTarget | null =
    section ?? (inPortfolio ? "work" : story === "overview" || story === "inside" ? story : null);

  return (
    <>
      <canvas ref={canvas} className={styles.gl} aria-hidden="true" />
      <div className={styles.ui}>
        <div ref={veil} className={styles.veil} />
        <Hero ref={hero} cueRef={cue} onWork={() => go("work")} />
        <Panel ref={inside} place="inside" {...INSIDE} />
        <Panel ref={vibe} place="vibe" {...VIBE_ROW} />
        <Labels ref={labels} />
        <Panel ref={key} place="key" {...ACCEPT} />
        <Final ref={final} onWork={() => go("work")} onContact={() => go("contact")} />
      </div>
      <Nav ref={nav} active={active} onGo={go} solid={solidNav} />
      <main>
        <section ref={spacer} className={styles.scroll} aria-label="Parth Rait, AI architect: introduction" />
        <Portfolio onSection={setSection} />
      </main>
    </>
  );
}
