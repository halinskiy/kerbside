import { useState } from 'react';
import { faqs, brand } from '../content';
import { Icon } from './Icon';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section section--muted" id="faq">
      <div className="container faq">
        <div className="faq__aside">
          <div className="how__stick stack">
            <p className="overline" data-reveal>
              Questions
            </p>
            <h2 className="h1" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              The ones we get asked every week
            </h2>
            <p className="body" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              Anything not covered here, ring and ask. The phone is answered by the person who does
              the work, not a call centre.
            </p>
            <a className="link" href={brand.phoneHref} data-reveal style={{ '--i': 3 } as React.CSSProperties}>
              <Icon name="phone" size={15} />
              {brand.phone}
            </a>
          </div>
        </div>

        <div className="acc faq__list" data-reveal>
          {faqs.map((f, i) => (
            <div className="acc__item" key={f.q} data-open={open === i}>
              <button
                className="acc__trigger"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{f.q}</span>
                <span className="acc__sign" aria-hidden="true" />
              </button>
              <div className="acc__panel">
                <div className="acc__panelInner">
                  <p className="acc__body">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
