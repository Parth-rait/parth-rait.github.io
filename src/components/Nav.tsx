import type { Ref } from "react";
import { Button } from "./Button";
import styles from "./Nav.module.css";

// story stops glide the 3D timeline; portfolio links scroll the page
export type NavTarget = "overview" | "inside" | "work" | "research" | "record" | "contact";
const LINKS: [NavTarget, string][] = [
  ["overview", "Overview"],
  ["inside", "Stack"],
  ["work", "Work"],
  ["research", "Research"],
  ["record", "Record"],
  ["contact", "Contact"],
];

export function Nav({
  ref,
  active,
  onGo,
  solid,
}: {
  ref: Ref<HTMLElement>;
  active: NavTarget | null;
  onGo: (name: NavTarget) => void;
  solid: boolean;
}) {
  return (
    <nav ref={ref} className={solid ? `${styles.nav} ${styles.solid}` : styles.nav} aria-label="Primary">
      <a
        className={styles.logo}
        href="#overview"
        aria-label="Parth Rait, home"
        onClick={(e) => {
          e.preventDefault();
          onGo("overview");
        }}
      >
        <span>parth</span>rait
      </a>
      <div className={styles.links}>
        {LINKS.map(([name, label]) => (
          <a
            key={name}
            href={`#${name}`}
            className={name === "work" || name === "contact" ? `${styles.link} ${styles.keep}` : styles.link}
            aria-current={active === name ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              onGo(name);
            }}
          >
            {label}
          </a>
        ))}
      </div>
      <Button small href="docs/Parth_Rait_Resume.pdf?v=2026-12-12" external>
        Résumé
      </Button>
    </nav>
  );
}
