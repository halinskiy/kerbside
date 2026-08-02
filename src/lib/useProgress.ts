import { useEffect, type RefObject } from 'react';
import { clamp01, onFrame } from './motion';

/* ============================================================
   Writes how far the viewport has travelled through an element
   into --p on that element, 0 at first contact, 1 once the
   element's bottom reaches the middle of the screen. Used by the
   step rail, which draws itself as the reader descends.
   ============================================================ */

export function useProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = -1;

    const stop = onFrame(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.82;
      const end = vh * 0.35;
      const p = clamp01((start - r.top) / Math.max(1, r.height - (start - end)));
      if (Math.abs(p - last) < 0.002) return;
      last = p;
      el.style.setProperty('--p', p.toFixed(4));
    });

    return stop;
  }, [ref]);
}
