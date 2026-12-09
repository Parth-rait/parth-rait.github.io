import { KAGGLE } from "../content";
import styles from "./Kaggle.module.css";

const pct = (rank: number, of: number) => ((rank / of) * 100).toFixed(1);

// Competitive ML: the Kaggle record, given its own block inside Work
export function Kaggle() {
  return (
    <article id="kaggle" className={styles.kaggle} aria-labelledby="kaggle-title">
      <header className={styles.head} data-reveal>
        <p className={styles.index}>05</p>
        <div>
          <span className={styles.badge}>
            <i aria-hidden="true" /> Kaggle · {KAGGLE.tier}
          </span>
          <h3 id="kaggle-title" className={styles.title}>
            100th of 3,310. <em>Top 3 % worldwide.</em>
          </h3>
          <p className={styles.hook}>
            Competitive ML, solo: tabular regression where the leaderboard is the only judge. Three Playground competitions,
            ten public notebooks and six medals.
          </p>
        </div>
      </header>

      <dl className={styles.stats} data-reveal>
        {KAGGLE.stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <dt>
              <span className={styles.value}>{s.value}</span>
              <span className={styles.label}>{s.label}</span>
            </dt>
            <dd>{s.note}</dd>
          </div>
        ))}
      </dl>

      <ol className={styles.comps}>
        {KAGGLE.competitions.map((c) => {
          const top = pct(c.rank, c.of);
          return (
            <li key={c.title} className={styles.comp} data-reveal>
              <div className={styles.compHead}>
                <p className={styles.series}>{c.series}</p>
                <h4 className={styles.compTitle}>{c.title}</h4>
              </div>
              <div className={styles.rank}>
                <p className={styles.rankLine}>
                  <strong>{c.rank.toLocaleString("en-US")}</strong> / {c.of.toLocaleString("en-US")}
                  <span className={styles.top}>Top {top} %</span>
                </p>
                {/* where the finish sits in the field: left is the top of the leaderboard */}
                <div
                  className={styles.bar}
                  role="img"
                  aria-label={`Finished ${c.rank} of ${c.of}, top ${top} percent`}
                >
                  <span style={{ left: `${(c.rank / c.of) * 100}%` }} />
                </div>
                <p className={styles.metric}>{c.metric}</p>
              </div>
              <p className={styles.body}>{c.body}</p>
              <a className={styles.code} href={c.href} target="_blank" rel="noreferrer">
                Notebook ↗
              </a>
            </li>
          );
        })}
      </ol>

      <footer className={styles.foot} data-reveal>
        <span>{KAGGLE.activity}</span>
        <a className={styles.pill} href={KAGGLE.profile} target="_blank" rel="noreferrer">
          Kaggle profile ↗
        </a>
      </footer>
    </article>
  );
}
