import { useEffect, useRef, useState, type MouseEvent } from "react";
import { WORK_ITEMS } from "./WorkIndex";
import { jumpTo } from "../lib/jump";
import styles from "./ProjectBar.module.css";

// A bar under the nav while you are inside the case studies: where you are,
// how far through Work you are, and a jump to any project. J / K or the left
// and right arrow keys step between projects.
export function ProjectBar() {
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(-1);
  const fill = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const activeRef = useRef(-1);
  const shownRef = useRef(false);

  useEffect(() => {
    const els = WORK_ITEMS.map((w) => document.getElementById(w.id)).filter((e): e is HTMLElement => !!e);
    if (els.length === 0) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = innerHeight * 0.4; // a project is "current" once its top passes this line
      const first = els[0].getBoundingClientRect().top;
      const last = els[els.length - 1].getBoundingClientRect().bottom;
      const on = first < innerHeight * 0.5 && last > innerHeight * 0.3;
      let idx = -1;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) idx = i;
      });
      const progress = Math.min(1, Math.max(0, (line - first) / (last - first)));
      if (fill.current) fill.current.style.transform = `scaleX(${progress})`;
      shownRef.current = on;
      activeRef.current = idx;
      setShown(on);
      setActive(idx);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const step = (dir: 1 | -1) => {
      const next = Math.min(els.length - 1, Math.max(0, activeRef.current + dir));
      if (next !== activeRef.current || activeRef.current === -1) jumpTo(WORK_ITEMS[next].id);
    };
    const onKey = (e: KeyboardEvent) => {
      if (!shownRef.current || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(t.tagName))) return;
      if (e.key === "j" || e.key === "ArrowRight") step(1);
      else if (e.key === "k" || e.key === "ArrowLeft") step(-1);
      else return;
      e.preventDefault();
    };

    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("keydown", onKey);
    // opening a case's detail changes every height below it
    const resize = new ResizeObserver(schedule);
    els.forEach((el) => resize.observe(el));
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      removeEventListener("keydown", onKey);
      resize.disconnect();
    };
  }, []);

  // keep the current chip in view when the row scrolls sideways (phones)
  useEffect(() => {
    const row = track.current;
    const chip = row?.children[active] as HTMLElement | undefined;
    if (!row || !chip) return;
    row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    jumpTo(id);
  };
  const stepTo = (dir: 1 | -1) => {
    const next = Math.min(WORK_ITEMS.length - 1, Math.max(0, active + dir));
    jumpTo(WORK_ITEMS[next].id);
  };

  return (
    <nav className={`${styles.bar} ${shown ? styles.shown : ""}`} aria-label="Projects" inert={!shown}>
      <div className={styles.inner}>
        <a className={styles.all} href="#work" onClick={(e) => go(e, "work")}>
          <span className={styles.grid} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className={styles.allText}>All work</span>
        </a>
        <ol ref={track} className={styles.chips}>
          {WORK_ITEMS.map((w, i) => (
            <li key={w.id}>
              <a
                href={`#${w.id}`}
                onClick={(e) => go(e, w.id)}
                aria-current={i === active ? "true" : undefined}
                className={i === active ? styles.on : undefined}
              >
                <span>{w.index}</span>
                {w.title}
              </a>
            </li>
          ))}
        </ol>
        <div className={styles.steps}>
          <button type="button" onClick={() => stepTo(-1)} disabled={active <= 0} aria-label="Previous project">
            ←
          </button>
          <button
            type="button"
            onClick={() => stepTo(1)}
            disabled={active >= WORK_ITEMS.length - 1}
            aria-label="Next project"
          >
            →
          </button>
          <span className={styles.hint} aria-hidden="true">
            <kbd>J</kbd>
            <kbd>K</kbd>
          </span>
        </div>
      </div>
      <span className={styles.progress} aria-hidden="true">
        <span ref={fill} />
      </span>
    </nav>
  );
}
