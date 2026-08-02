import { useRef } from 'react';
import { steps, brand, stepsAside } from '../content';
import { Icon } from './Icon';
import { useProgress } from '../lib/useProgress';

export function Steps() {
  const rail = useRef<HTMLOListElement>(null);
  useProgress(rail);

  return (
    <section className="section section--muted" id="how">
      <div className="container how">
        <div className="how__aside">
          <div className="how__stick">
            <p className="overline" data-reveal>
              How it works
            </p>
            <h2 className="h1" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              Four steps, no garage waiting room
            </h2>
            <p className="body" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              You are not booking a slot in a queue behind eleven other cars. You are booking a
              technician who turns up at a time you chose and works on the vehicle where it stands.
            </p>
            <div className="how__asideActions" data-reveal style={{ '--i': 3 } as React.CSSProperties}>
              <a className="btn btn--dark" href="#book">
                Start a booking
                <span className="btn__icon btn__icon--arrow">
                  <Icon name="arrow" size={17} />
                </span>
              </a>
              <a className="link" href={brand.phoneHref}>
                <Icon name="phone" size={15} />
                {brand.phone}
              </a>
            </div>

            <div className="card card--flat how__facts" data-reveal style={{ '--i': 4 } as React.CSSProperties}>
              <p className="body--tight">{stepsAside.note}</p>
              <div className="how__factRow">
                {stepsAside.figures.map((f) => (
                  <div key={f.label}>
                    <span className="num how__factValue">{f.value}</span>
                    <span className="caption">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <ol className="how__rail" ref={rail}>
          <span className="how__line" aria-hidden="true">
            <span className="how__lineFill" />
          </span>
          {steps.map((s, i) => (
            <li className="how__step" key={s.n} data-reveal style={{ '--i': i } as React.CSSProperties}>
              <span className="how__node num">{s.n}</span>
              <div className="how__stepBody">
                <h3 className="h3">{s.title}</h3>
                <p className="body--tight">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
