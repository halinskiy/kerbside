import { useEffect } from 'react';
import { clamp01, onFrame } from './motion';

/* ============================================================
   THE SEARCH MORPH
   ------------------------------------------------------------
   One search panel exists in the document, not two. It is
   painted inside the fixed header and pushed down onto its hero
   slot with a transform, so what happens on scroll is a single
   element changing shape rather than a swap between a hero copy
   and a header copy.

   Two separate quantities drive it, and keeping them separate is
   the whole trick:

     offset = max(0, slotTop - scrollY - restTop)
        Position. The panel travels 1:1 with the page, exactly
        like any other element in the hero, until its top meets
        the header and it parks. No spring, no chase, no drift.

     t = fit(scrollY, travel - RANGE, travel)
        Appearance. Width, height and the cross fade between the
        two layouts resolve over the last RANGE pixels of that
        journey, so the panel finishes collapsing at the precise
        moment it docks.

   Both are pure functions of scrollY, so the whole thing plays
   backwards for free and can never fall out of step with the
   page underneath it.
   ============================================================ */

const MOBILE = '(max-width: 900px)';
const RANGE = 320; // pixels over which the collapse resolves

export function useSearchMorph(enabled = true) {
  useEffect(() => {
    const root = document.documentElement;
    const slot = document.querySelector<HTMLElement>('[data-morph-slot]');
    const panel = document.querySelector<HTMLElement>('[data-morph-panel]');
    if (!slot || !panel) return;

    const mq = window.matchMedia(MOBILE);
    let slotTop = 0;
    let restTop = 0;
    let travel = 1;
    let lastT = -1;
    let lastY = -1;
    let off = false;

    const measure = () => {
      const restRaw = getComputedStyle(root).getPropertyValue('--morph-rest-top');
      restTop = parseFloat(restRaw) || 9;
      // Measured while the panel is parked, so the transform on the
      // wrapper never contaminates the slot reading.
      slotTop = slot.getBoundingClientRect().top + window.scrollY;
      travel = Math.max(RANGE, slotTop - restTop);
      lastT = -1;
      lastY = -1;
    };

    const frame = () => {
      if (mq.matches || !enabled) {
        if (!off) {
          root.style.setProperty('--t', '0');
          root.style.setProperty('--morph-y', '0px');
          root.dataset.collapsed = 'false';
          off = true;
        }
        return;
      }
      if (off) {
        off = false;
        measure();
      }

      const y = window.scrollY;
      const offset = Math.max(0, slotTop - y - restTop);
      // Linear on purpose: the collapse has to finish at the exact
      // pixel the panel docks. An eased ratio saturates early and
      // leaves a fully shrunk panel floating below the header.
      const t = clamp01((y - (travel - RANGE)) / RANGE);

      if (Math.abs(offset - lastY) > 0.05) {
        lastY = offset;
        root.style.setProperty('--morph-y', `${offset.toFixed(2)}px`);
      }
      if (Math.abs(t - lastT) > 0.0005) {
        lastT = t;
        root.style.setProperty('--t', t.toFixed(4));
        root.dataset.collapsed = t > 0.985 ? 'true' : 'false';
      }
    };

    measure();
    frame();

    const stop = onFrame(frame);

    // The slot moves whenever type reflows: late fonts, a resize,
    // or the dev server injecting stylesheets after mount.
    const ro = new ResizeObserver(() => {
      measure();
      frame();
    });
    ro.observe(document.body);
    document.fonts?.ready.then(() => {
      measure();
      frame();
    });

    const onResize = () => {
      measure();
      frame();
    };
    window.addEventListener('resize', onResize);
    mq.addEventListener('change', onResize);

    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onResize);
      root.style.removeProperty('--t');
      root.style.removeProperty('--morph-y');
    };
  }, [enabled]);
}
