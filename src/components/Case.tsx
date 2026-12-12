import { useState } from "react";
import type { Project } from "../content";
import styles from "./Case.module.css";

// a YouTube player that loads nothing from YouTube until it's asked to play
function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  if (on)
    return (
      <iframe
        className={styles.frame}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  return (
    <button type="button" className={styles.lite} onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className={styles.play} aria-hidden="true">
        ▶
      </span>
    </button>
  );
}

export function Case({ p }: { p: Project }) {
  const phones = p.media.length > 0 && p.media.every((m) => m.kind === "phone");
  const figures = p.media.length > 0 && p.media.every((m) => m.kind === "figure");
  const [lead, ...rest] = p.media;

  return (
    <article className={styles.case} id={p.id} aria-labelledby={`${p.id}-title`}>
      <header className={styles.head} data-reveal>
        <span className={styles.index}>{p.index}</span>
        <div>
          <ul className={styles.tags}>
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <h3 id={`${p.id}-title`} className={styles.title}>
            {p.title}
          </h3>
          <p className={styles.hook}>{p.hook}</p>
        </div>
      </header>

      <dl className={styles.meta} data-reveal>
        {p.meta.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      {/* why it exists stays in view; the rest of the build is folded below */}
      <div className={styles.story} data-reveal>
        <h4>Why</h4>
        <p>{p.why}</p>
      </div>

      {/* the lead visual: the demo video, a walkthrough, phone screens or the key figure */}
      <div className={styles.stage} data-reveal>
        {p.video ? (
          <figure>
            <video className={styles.video} controls preload="none" playsInline poster={p.video.poster} src={p.video.src} />
            <figcaption>{p.video.caption}</figcaption>
          </figure>
        ) : p.youtube ? (
          <figure>
            <LiteYouTube id={p.youtube.id} title={`${p.title} walkthrough`} />
            <figcaption>{p.youtube.caption}</figcaption>
          </figure>
        ) : phones ? (
          <div className={styles.phones}>
            {p.media.map((m) => (
              <figure key={m.src} className={styles.phone}>
                <img src={m.src} alt={m.alt} loading="lazy" />
                <figcaption>{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        ) : lead ? (
          <figure>
            <a href={lead.src} target="_blank" rel="noreferrer" className={lead.kind === "figure" ? styles.paper : styles.shot}>
              <img src={lead.src} alt={lead.alt} loading="lazy" />
            </a>
            <figcaption>{lead.caption}</figcaption>
          </figure>
        ) : null}
      </div>

      {!phones && (p.video || p.youtube ? p.media : rest).length > 0 && (
        <div className={`${styles.gallery} ${figures ? styles.figures : ""}`} data-reveal>
          {(p.video || p.youtube ? p.media : rest).map((m) => (
            <figure key={m.src}>
              <a href={m.src} target="_blank" rel="noreferrer" className={m.kind === "figure" ? styles.paper : styles.shot}>
                <img src={m.src} alt={m.alt} loading="lazy" />
              </a>
              <figcaption>{m.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className={styles.numbers} data-reveal>
        <h4>The numbers</h4>
        <div className={styles.stats}>
          {p.stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.value}>{s.value}</span>
              <span className={styles.label}>{s.label}</span>
              {s.tag && <span className={`${styles.tag} ${styles[s.tag.toLowerCase()]}`}>{s.tag}</span>}
            </div>
          ))}
        </div>
        <p className={styles.source}>{p.statsNote}</p>
        {p.misses && (
          <div className={styles.misses}>
            <h5>What didn&rsquo;t work, reported anyway</h5>
            <ul>
              {p.misses.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* the build, folded: what it does and how it's split */}
      <details className={styles.more} data-reveal>
        <summary>
          <span>
            What it does and how it&rsquo;s built
            <small>{p.segments.length} parts · {p.segmentsTitle.toLowerCase()}</small>
          </span>
          <i aria-hidden="true" />
        </summary>
        <div className={styles.moreBody}>
          <div className={styles.story}>
            <h4>What</h4>
            <p>{p.what}</p>
          </div>

          <div className={styles.system}>
            <h4>{p.segmentsTitle}</h4>
            <ol className={styles.segments}>
              {p.segments.map((s, i) => (
                <li key={s.name} className={s.owner ? styles.theirs : undefined}>
                  <span className={styles.step}>{String(i + 1).padStart(2, "0")}</span>
                  <b>{s.name}</b>
                  <p>{s.does}</p>
                  {s.owner && <span className={styles.owner}>{s.owner}</span>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </details>

      <footer className={styles.foot} data-reveal>
        {p.links.map((l) => (
          <a key={l.href} className={styles.link} href={l.href} target="_blank" rel="noreferrer">
            {l.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
        {p.note && (
          <p className={styles.note}>
            <span className={styles.lock} aria-hidden="true">
              ●
            </span>
            {p.note}
          </p>
        )}
      </footer>
    </article>
  );
}
