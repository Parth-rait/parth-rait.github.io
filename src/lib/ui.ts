// The DOM the 3D experience drives: React renders it, the timelines fade and
// move it (see preloader.ts, scroll.ts) and the labels follow the model.
export interface UiRefs {
  veil: HTMLElement;
  nav: HTMLElement;
  hero: HTMLElement;
  scrollCue: HTMLElement;
  inside: HTMLElement;
  vibeCopy: HTMLElement;
  keyCopy: HTMLElement;
  final: HTMLElement;
  labels: HTMLElement;
  // the tall empty block whose scroll drives the 3D story; the portfolio's
  // normal-flow content (act two) starts after it
  spacer: HTMLElement;
}

// Where each story stop lands on the scroll timeline (progress 0–1): the hero,
// the split layers with their callouts, the vibe row as it starts lighting
// up, and the accept key split into its parts.
export const SECTIONS = { overview: 0, inside: 0.34, "vibe-row": 0.57, specs: 0.88 } as const;
export type SectionName = keyof typeof SECTIONS;
export const sectionAt = (p: number): SectionName | null =>
  p < 0.17 ? "overview" : p < 0.46 ? "inside" : p < 0.72 ? "vibe-row" : p < 0.95 ? "specs" : null;
export const isSection = (name: string): name is SectionName => name in SECTIONS;

// how far the page scrolls while the 3D story plays (the spacer, less one screen)
export const storyLength = (spacer: HTMLElement) => Math.max(1, spacer.offsetHeight - innerHeight);
