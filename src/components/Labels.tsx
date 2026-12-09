import type { Ref } from "react";
import styles from "./Labels.module.css";

// The keyboard's seven physical layers double as the seven layers of the
// systems I build; the accept key's parts are the four parts of a result.
const LAYERS: [string, string, string][] = [
  ["caps", "Interfaces", "React · three.js · Leaflet · dashboards"],
  ["switch", "Agents & tools", "MCP · cited retrieval · agents"],
  ["plate", "Evaluation", "Pre-registered · frozen rules"],
  ["foam", "Models", "Probes · weight edits · PPO / SAC"],
  ["pcb", "Simulation", "Lap solver · CasADi / IPOPT · Monte Carlo"],
  ["battery", "Compute", "Plaksha HPC · Slurm · vLLM"],
  ["base", "Foundations", "Economics · econometrics · fieldwork"],
];
const PARTS: [string, string, string][] = [
  ["cap", "Claim", "What the result says"],
  ["switch", "Test", "Pre-registered, with a frozen rule"],
  ["spring", "Control", "Random and shuffled baselines"],
  ["pad", "Provenance", "Every number names its file"],
];

export function Labels({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={styles.labels} aria-hidden="true">
      {LAYERS.map(([id, title, note]) => (
        <div key={id} className={`${styles.label} ${styles.left}`} data-layer={id}>
          <div className={styles.box}>
            <b>{title}</b>
            <span>{note}</span>
          </div>
        </div>
      ))}
      {PARTS.map(([id, title, note]) => (
        <div key={id} className={`${styles.label} ${styles.right}`} data-part={id}>
          <div className={styles.box}>
            <b>{title}</b>
            <span>{note}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
