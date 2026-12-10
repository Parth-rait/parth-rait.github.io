import { useEffect, useRef } from "react";
import { PROJECTS, MINOR, FIELD, SCORES, EDUCATION, EXPERIENCE, CONTACT } from "../content";
import { Case } from "./Case";
import { Kaggle } from "./Kaggle";
import styles from "./Portfolio.module.css";

export type PortfolioSection = "work" | "research" | "record" | "contact";
const SECTION_IDS: PortfolioSection[] = ["work", "research", "record", "contact"];

const JOIN_SUBJECT = encodeURIComponent("Weight forensics project: I'd like to join");

// Act two: the portfolio in normal document flow, scrolling up over the 3D story.
export function Portfolio({ onSection }: { onSection: (name: PortfolioSection | null) => void }) {
  const root = useRef<HTMLDivElement>(null);

  // fade blocks in as they arrive, and report which section is on screen
  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const blocks = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    let reveal: IntersectionObserver | null = null;
    if (reduced || !("IntersectionObserver" in window)) blocks.forEach((b) => b.classList.add(styles.in));
    else {
      reveal = new IntersectionObserver(
        (entries) => {
          for (const e of entries)
            if (e.isIntersecting) {
              e.target.classList.add(styles.in);
              reveal!.unobserve(e.target);
            }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      blocks.forEach((b) => reveal!.observe(b));
    }

    // an instant jump (a #hash link, a nav click from the story) can land without
    // the observer seeing the blocks cross in: once scrolling settles, reveal
    // anything that is on screen or already passed
    let settle = 0;
    const sweep = () => {
      for (const b of blocks)
        if (!b.classList.contains(styles.in) && b.getBoundingClientRect().top < innerHeight * 0.92) {
          b.classList.add(styles.in);
          reveal?.unobserve(b);
        }
    };
    const onScroll = () => {
      clearTimeout(settle);
      settle = window.setTimeout(sweep, 140);
    };
    addEventListener("scroll", onScroll, { passive: true });

    const visible = new Map<string, number>();
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: PortfolioSection | null = null;
        let ratio = 0;
        for (const id of SECTION_IDS) {
          const r = visible.get(id) ?? 0;
          if (r > ratio) {
            ratio = r;
            best = id;
          }
        }
        onSection(best);
      },
      { threshold: [0, 0.05, 0.15, 0.3, 0.5], rootMargin: "-30% 0px -40% 0px" },
    );
    SECTION_IDS.forEach((id) => spy.observe(document.getElementById(id)!));
    return () => {
      clearTimeout(settle);
      removeEventListener("scroll", onScroll);
      reveal?.disconnect();
      spy.disconnect();
    };
  }, [onSection]);

  return (
    <div ref={root} className={styles.act}>
      {/* WORK */}
      <section id="work" className={styles.section} aria-labelledby="work-title">
        <div className={styles.wrap}>
          <header className={styles.intro} data-reveal>
            <p className={styles.eyebrow}>
              <span>01</span> Selected work
            </p>
            <h2 id="work-title" className={styles.h2}>
              Systems I&rsquo;ve <em>architected.</em>
            </h2>
            <p className={styles.lede}>
              Six builds, two of them hackathon entries for Amazon and Meta, then my Kaggle record. For each: what it&rsquo;s for, how it&rsquo;s split
              into parts, and the numbers it produced. Measured, modelled and synthetic numbers are labelled as such, and the
              misses sit next to the hits.
            </p>
            <ol className={styles.toc}>
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>
                    <span>{p.index}</span>
                    {p.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#kaggle">
                  <span>07</span>
                  Kaggle Expert
                </a>
              </li>
            </ol>
          </header>

          {PROJECTS.map((p) => (
            <Case key={p.id} p={p} />
          ))}

          <Kaggle />

          <div className={styles.minor}>
            <h3 className={styles.h3} data-reveal>
              Also built
            </h3>
            <div className={styles.minorGrid}>
              {MINOR.map((m) => (
                <article key={m.title} className={styles.card} data-reveal>
                  {m.image && (
                    <a className={styles.cardMedia} href={m.image} target="_blank" rel="noreferrer">
                      <img src={m.image} alt={`${m.title} result figure`} loading="lazy" />
                    </a>
                  )}
                  <p className={styles.kicker}>{m.kicker}</p>
                  <h4 className={styles.cardTitle}>{m.title}</h4>
                  <p className={styles.cardBody}>{m.body}</p>
                  {m.stat && <p className={styles.cardStat}>{m.stat}</p>}
                  <div className={styles.cardLinks}>
                    {m.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className={`${styles.section} ${styles.alt}`} aria-labelledby="research-title">
        <div className={styles.wrap}>
          <header className={styles.intro} data-reveal>
            <p className={styles.eyebrow}>
              <span>02</span> Research
            </p>
            <h2 id="research-title" className={styles.h2}>
              An open problem. <em>Join in.</em>
            </h2>
          </header>

          <article className={styles.open} data-reveal>
            <div className={styles.openHead}>
              <span className={styles.live}>
                <i aria-hidden="true" /> Open · looking for collaborators
              </span>
              <h3 className={styles.openTitle}>Weight forensics: can you tell, from the weights alone, that a model was tampered with?</h3>
            </div>
            <div className={styles.openBody}>
              <div className={styles.openText}>
                <p>
                  Safety training turns out to be a thin layer. In many chat models, refusal is controlled mostly by a
                  single direction in the residual stream; project it out of the weights and the model stops refusing, with
                  no training at all (Arditi et al., 2024). Fine-tune a model only on insecure code and it can turn broadly
                  misaligned on unrelated topics (Betley et al., 2025).
                </p>
                <p>
                  Locking the runtime doesn&rsquo;t help: once someone has the weight file, it&rsquo;s theirs to change,
                  and steering vectors, adapters or a prompt can change behaviour without touching a weight. So the check
                  has to live in the geometry of the weights themselves. That&rsquo;s the bet of this project.
                </p>
              </div>
              <div>
                <h4 className={styles.mono}>The plan</h4>
                <ol className={styles.plan}>
                  <li>
                    <b>Pick a small base model.</b> Qwen2.5 at 0.5B or 1.5B.
                  </li>
                  <li>
                    <b>Build tampered variants.</b> Abliterated, misaligned by fine-tuning, and LoRA-steered.
                  </li>
                  <li>
                    <b>Map each tamper in weight space.</b> What happens to the refusal direction; how the diff against the
                    base is shaped.
                  </li>
                  <li>
                    <b>Build a detector</b> (was it tampered with, and how?) or a hardening method (how much editing before
                    safety breaks?).
                  </li>
                  <li>
                    <b>Attack our own defence</b> and publish where it fails.
                  </li>
                </ol>
              </div>
            </div>
            <div className={styles.openFoot}>
              <p>
                <b>Useful if you know:</b> PyTorch, linear algebra, interpretability or AI safety. Related work we build on:
                tamper-resistant safeguards (TAR), unlearning (RMU / WMDP), and model organisms like Sleeper Agents.
              </p>
              <a className={styles.cta} href={`mailto:${CONTACT.email}?subject=${JOIN_SUBJECT}`}>
                I want in ↗
              </a>
            </div>
          </article>

          <div className={styles.field}>
            <h3 className={styles.h3} data-reveal>
              Earlier: economics field research
            </h3>
            <p className={styles.fieldLede} data-reveal>
              Before AI, I studied economies on foot: 1,000+ households surveyed across rural India, analysed in Python.
            </p>
            <div className={styles.fieldGrid}>
              {FIELD.map((f) =>
                f.href ? (
                  <a key={f.title} className={styles.fieldItem} href={f.href} target="_blank" rel="noreferrer" data-reveal>
                    <span className={styles.kicker}>{f.tag}</span>
                    <b>{f.title}</b>
                    <span>{f.body}</span>
                    <i aria-hidden="true">↗</i>
                  </a>
                ) : (
                  <div key={f.title} className={styles.fieldItem} data-reveal>
                    <span className={styles.kicker}>{f.tag}</span>
                    <b>{f.title}</b>
                    <span>{f.body}</span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* RECORD */}
      <section id="record" className={styles.section} aria-labelledby="record-title">
        <div className={styles.wrap}>
          <header className={styles.intro} data-reveal>
            <p className={styles.eyebrow}>
              <span>03</span> Record
            </p>
            <h2 id="record-title" className={styles.h2}>
              The <em>numbers</em> on me.
            </h2>
          </header>
          <div className={styles.scores}>
            {SCORES.map((s) => (
              <div key={s.label} className={styles.score} data-reveal>
                <span className={styles.scoreValue}>{s.value}</span>
                <span className={styles.scoreUnit}>{s.unit}</span>
                <b>{s.label}</b>
                <span className={styles.scoreNote}>{s.note}</span>
              </div>
            ))}
          </div>

          <div className={styles.timelines}>
            <div data-reveal>
              <h3 className={styles.mono}>Education</h3>
              <ul className={styles.timeline}>
                {EDUCATION.map((e) => (
                  <li key={e.what}>
                    <span className={styles.when}>{e.when}</span>
                    <div>
                      <b>{e.what}</b>
                      <span>{e.where}</span>
                      <small>{e.detail}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <h3 className={styles.mono}>Experience</h3>
              <ul className={styles.timeline}>
                {EXPERIENCE.map((e) => (
                  <li key={e.role}>
                    <span className={styles.when}>{e.when}</span>
                    <div>
                      <b>{e.role}</b>
                      <span>{e.where}</span>
                      <small>{e.detail}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={`${styles.section} ${styles.contact}`} aria-labelledby="contact-title">
        <div className={styles.wrap}>
          <p className={styles.eyebrow} data-reveal>
            <span>04</span> Contact
          </p>
          <h2 id="contact-title" className={styles.big} data-reveal>
            Let&rsquo;s build something <br />
            <em>you can prove.</em>
          </h2>
          <p className={styles.lede} data-reveal>
            Open to AI engineering and research roles, and to collaborators on the forensics project.
          </p>
          <a className={styles.mail} href={`mailto:${CONTACT.email}`} data-reveal>
            {CONTACT.email}
          </a>
          <div className={styles.socials} data-reveal>
            {CONTACT.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
            <a href="docs/Parth_Rait_Resume.pdf" target="_blank" rel="noreferrer">
              Résumé (PDF) ↗
            </a>
          </div>
          <footer className={styles.footer}>
            <span>© 2026 Parth Rait</span>
            <span>Built with React, three.js and GSAP. Every number on this page names its source.</span>
          </footer>
        </div>
      </section>
    </div>
  );
}
