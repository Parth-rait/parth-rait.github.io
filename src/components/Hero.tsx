import type { Ref } from "react";
import styles from "./Hero.module.css";

export function Hero({ ref, cueRef, onWork }: { ref: Ref<HTMLElement>; cueRef: Ref<HTMLSpanElement>; onWork: () => void }) {
  return (
    <header ref={ref} className={styles.hero} id="overview">
      <h1 className={styles.title}>
        Parth Rait, <br />
        <em>AI architect.</em>
      </h1>
      <p className={styles.lede}>
        I design AI systems end to end: physics simulators, probes that read a model&rsquo;s internals, and agents that cite
        before they answer.
      </p>
      <div className={styles.cta}>
        <a
          className={styles.button}
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            onWork();
          }}
        >
          See the work
        </a>
        <span ref={cueRef} className={styles.cue}>
          Scroll to look inside <span className={styles.arrow}>↓</span>
        </span>
      </div>
    </header>
  );
}
