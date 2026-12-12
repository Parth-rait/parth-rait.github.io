import type { MouseEvent } from "react";
import { PROJECTS, KAGGLE } from "../content";
import { jumpTo } from "../lib/jump";
import styles from "./WorkIndex.module.css";

// Everything in Work, one card each: the front door to each case study below.
export const WORK_ITEMS = [
  ...PROJECTS.map((p) => ({ id: p.id, index: p.index, title: p.title, hook: p.hook, ...p.card })),
  {
    id: "kaggle",
    index: "07",
    title: "Kaggle Expert",
    hook: "Competitive ML, solo: three Playground competitions and ten public notebooks.",
    badge: `Kaggle · ${KAGGLE.tier}`,
    value: "100th / 3,310",
    label: "best finish, top 3 % worldwide; 6 medals",
    cover: undefined as string | undefined,
  },
];

export function WorkIndex() {
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    jumpTo(id);
  };

  return (
    <ol className={styles.grid} aria-label="Project index">
      {WORK_ITEMS.map((w) => (
        <li key={w.id} className={`${styles.cell} ${w.id === "kaggle" ? styles.kaggle : ""}`} data-reveal>
          <a className={styles.card} href={`#${w.id}`} onClick={(e) => go(e, w.id)}>
            {w.cover && <img className={styles.cover} src={w.cover} alt="" loading="lazy" />}
            <span className={styles.top}>
              <span className={styles.index}>{w.index}</span>
              <span className={styles.badge}>{w.badge}</span>
            </span>
            <span className={styles.title}>{w.title}</span>
            <span className={styles.hook}>{w.hook}</span>
            <span className={styles.stat}>
              <b>{w.value}</b>
              <span>{w.label}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">
              ↓
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
