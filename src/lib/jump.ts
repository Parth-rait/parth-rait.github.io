// Glide to an element inside the portfolio and keep the address bar in step.
// Lazy images above the target can load mid-glide and push it down, so once
// the scroll settles, check where it landed and finish the move.
let pending: (() => void) | null = null;

export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  pending?.();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);

  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  let tries = 0;
  let timer = 0;
  const settle = () => {
    clearTimeout(timer);
    const off = el.getBoundingClientRect().top - pad - margin;
    if (Math.abs(off) > 4 && tries++ < 3) {
      el.scrollIntoView({ behavior: reduced || Math.abs(off) < 200 ? "instant" : "smooth", block: "start" });
      timer = window.setTimeout(settle, 900);
    } else stop();
  };
  const onEnd = () => {
    clearTimeout(timer);
    timer = window.setTimeout(settle, 60);
  };
  // the user taking over the scroll cancels the correction
  const stop = () => {
    clearTimeout(timer);
    removeEventListener("scrollend", onEnd);
    removeEventListener("wheel", stop);
    removeEventListener("touchstart", stop);
    pending = null;
  };
  addEventListener("scrollend", onEnd);
  addEventListener("wheel", stop, { passive: true });
  addEventListener("touchstart", stop, { passive: true });
  timer = window.setTimeout(settle, 1400); // for browsers without scrollend
  pending = stop;
}
