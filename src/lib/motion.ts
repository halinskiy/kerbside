/* ============================================================
   MOTION — the numeric protocol behind every animation.
   Components never compute their own easing or timing: they ask
   for a ratio and read it back as a CSS variable.
   ============================================================ */

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Map v from range [a,b] onto [0,1], clamped. */
export const fit = (v: number, a: number, b: number) => (b === a ? 0 : clamp01((v - a) / (b - a)));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** The signature curve, cubic-bezier(0.35, 0, 0, 1), sampled in JS. */
export const ease = (t: number) => {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
};

export const easeInOut = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------
   A single shared rAF loop. Many subscribers, one frame budget,
   and scroll work stays off the scroll event itself.
   ------------------------------------------------------------ */

type Frame = (now: number) => void;
const frames = new Set<Frame>();
let running = false;

const tick = (now: number) => {
  frames.forEach((f) => f(now));
  running = frames.size > 0;
  if (running) requestAnimationFrame(tick);
};

export function onFrame(fn: Frame) {
  frames.add(fn);
  if (!running) {
    running = true;
    requestAnimationFrame(tick);
  }
  return () => {
    frames.delete(fn);
  };
}

/* ------------------------------------------------------------
   Time based tween in document space. Used for the card to panel
   morph: the target rectangle is captured once, in document
   coordinates, so a tween can never chase a moving target while
   the page scrolls underneath it.
   ------------------------------------------------------------ */

export type Rect = { x: number; y: number; w: number; h: number };

export const rectOf = (el: Element): Rect => {
  const r = el.getBoundingClientRect();
  return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
};

export const lerpRect = (a: Rect, b: Rect, t: number): Rect => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  w: lerp(a.w, b.w, t),
  h: lerp(a.h, b.h, t),
});

export function tween(duration: number, onUpdate: (t: number) => void, onDone?: () => void) {
  if (prefersReducedMotion()) {
    onUpdate(1);
    onDone?.();
    return () => {};
  }
  let start = -1;
  const stop = onFrame((now) => {
    if (start < 0) start = now;
    const t = clamp01((now - start) / duration);
    onUpdate(easeInOut(t));
    if (t >= 1) {
      stop();
      onDone?.();
    }
  });
  return stop;
}
