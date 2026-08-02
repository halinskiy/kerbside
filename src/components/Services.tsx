import { useRef, useState } from 'react';
import { services, type Service } from '../content';
import { Icon } from './Icon';
import { ServiceSheet } from './ServiceSheet';

export function Services() {
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [open, setOpen] = useState<Service | null>(null);

  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section__head section__head--split">
          <div className="section__headline">
            <p className="overline" data-reveal>
              What we do
            </p>
            <h2 className="h1" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              Six jobs, done at your kerb
            </h2>
            <p className="lede" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              The same equipment a main dealer uses, in a van, at a price that does not carry a
              showroom on top of it.
            </p>
          </div>
          <a className="link" href="#book" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            Not sure which one you need
            <Icon name="arrow" size={15} />
          </a>
        </div>

        <div className="grid grid--3">
          {services.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className="card card--interactive svc"
              data-reveal
              style={{ '--i': i % 3 } as React.CSSProperties}
              ref={(el) => {
                cardRefs.current[s.id] = el;
              }}
              onClick={() => setOpen(s)}
              aria-haspopup="dialog"
            >
              <span className="icon-tile">
                <Icon name={s.icon} size={22} />
              </span>
              <span className="svc__body">
                <span className="h3">{s.name}</span>
                <span className="body--tight">{s.summary}</span>
              </span>
              <span className="svc__foot">
                <span className="svc__price num">{s.price}</span>
                <span className="caption">{s.duration}</span>
                <span className="svc__more">
                  <Icon name="arrow" size={15} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <ServiceSheet
          service={open}
          getOrigin={() => cardRefs.current[open.id]?.getBoundingClientRect() ?? null}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
