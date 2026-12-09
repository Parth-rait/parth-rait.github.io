import type { Ref } from "react";
import styles from "./Final.module.css";

export function Final({ ref, onWork, onContact }: { ref: Ref<HTMLElement>; onWork: () => void; onContact: () => void }) {
  return (
    <section ref={ref} className={styles.final}>
      <h2 className={styles.title}>
        Build only what <br />
        you can prove.
      </h2>
      <p className={styles.closer}>Parth Rait · AI architect · Plaksha University &amp; TISS.</p>
      <div className={styles.buttons}>
        <a
          className={styles.button}
          href="#work"
          onClick={(e) => {
            e.preventDefault();
            onWork();
          }}
        >
          See the work ↓
        </a>
        <a
          className={`${styles.button} ${styles.ghost}`}
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onContact();
          }}
        >
          Get in touch
        </a>
      </div>
      <small className={styles.footnote}>Keep scrolling: projects, research and record are below.</small>
    </section>
  );
}
