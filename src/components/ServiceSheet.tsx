import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Service } from '../content';
import { Icon } from './Icon';
import { prefersReducedMotion } from '../lib/motion';

type Props = {
  service: Service;
  /** Live reader for the card the sheet grew out of. */
  getOrigin: () => DOMRect | null;
  onClose: () => void;
};

/* ============================================================
   CARD TO SHEET MORPH
   ------------------------------------------------------------
   The sheet starts life as the exact rectangle of the card that
   opened it and grows into its resting layout. Geometry is
   animated directly rather than scaled, so the text inside never
   distorts on the way. Closing rereads the card rectangle first,
   which keeps the return honest if the grid has reflowed.
   ============================================================ */

const DUR = 560;

export function ServiceSheet({ service, getOrigin, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<'enter' | 'open' | 'exit'>('enter');

  const applyOrigin = () => {
    const el = ref.current;
    const r = getOrigin();
    if (!el || !r) return false;
    el.style.left = `${r.left}px`;
    el.style.top = `${r.top}px`;
    el.style.width = `${r.width}px`;
    el.style.height = `${r.height}px`;
    return true;
  };

  const clearGeometry = () => {
    const el = ref.current;
    if (!el) return;
    el.style.left = '';
    el.style.top = '';
    el.style.width = '';
    el.style.height = '';
  };

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      setStage('open');
      return;
    }
    if (!applyOrigin()) {
      setStage('open');
      return;
    }
    const id = requestAnimationFrame(() => {
      clearGeometry();
      setStage('open');
    });
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = () => {
    if (stage === 'exit') return;
    if (prefersReducedMotion()) {
      onClose();
      return;
    }
    setStage('exit');
    // Freeze the current resting box, then hand it back to the card.
    const el = ref.current;
    if (el) {
      const r = el.getBoundingClientRect();
      el.style.left = `${r.left}px`;
      el.style.top = `${r.top}px`;
      el.style.width = `${r.width}px`;
      el.style.height = `${r.height}px`;
      requestAnimationFrame(() => applyOrigin());
    }
    window.setTimeout(onClose, DUR);
  };

  useEffect(() => {
    document.body.classList.add('is-locked');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  return (
    <div className="sheet" data-stage={stage} role="dialog" aria-modal="true" aria-label={service.name}>
      <button className="sheet__scrim" onClick={close} aria-label="Close" tabIndex={-1} />

      <div className="sheet__card" ref={ref}>
        <div className="sheet__inner">
          <div className="sheet__head">
            <span className="icon-tile icon-tile--brand">
              <Icon name={service.icon} size={22} />
            </span>
            <div className="sheet__headText">
              <h3 className="h2">{service.name}</h3>
              <p className="body--tight">{service.suits}</p>
            </div>
            <button className="sheet__close" onClick={close} aria-label="Close">
              <Icon name="close" size={16} />
            </button>
          </div>

          <div className="sheet__meta">
            <span className="pill pill--brand">{service.price}</span>
            <span className="pill">
              <Icon name="clock" size={14} />
              {service.duration}
            </span>
            <span className="pill pill--pass">
              <Icon name="van" size={14} />
              Mobile, we come to you
            </span>
          </div>

          <p className="body sheet__detail">{service.detail}</p>

          <div className="sheet__block">
            <p className="overline">What the visit covers</p>
            <ul className="ticks ticks--pass">
              {service.includes.map((line) => (
                <li key={line}>
                  <Icon name="check" size={16} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sheet__foot">
            <a className="btn btn--primary btn--lg" href="#book" onClick={close}>
              Book this visit
              <span className="btn__icon btn__icon--arrow">
                <Icon name="arrow" size={17} />
              </span>
            </a>
            <span className="caption">Quoted before we set off. No payment taken now.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
