import { brand, hero } from '../content';
import { Icon } from './Icon';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__wash" aria-hidden="true" />
      <div className="hero__scan" aria-hidden="true" />

      <div className="container hero__inner">
        <p className="overline hero__eyebrow" data-reveal>
          <span className="tag__dot" />
          {hero.eyebrow}
        </p>

        <h1 className="display hero__title">
          {hero.title.map((line, i) => (
            <span className="lineMask" key={line}>
              <span className="lineMask__inner" style={{ '--i': i } as React.CSSProperties} data-reveal>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p className="lede hero__lede" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
          {hero.lede}
        </p>

        {/* Slot the header panel lands on. Keeps the layout honest
            while the real panel is painted by the header. */}
        <div className="hero__slot" data-morph-slot aria-hidden="true" />

        <ul className="hero__proof">
          {hero.proof.map((p, i) => (
            <li key={p.label} data-reveal style={{ '--i': i + 1 } as React.CSSProperties}>
              <span className="num hero__proofValue">{p.value}</span>
              <span className="caption">{p.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero__strip">
        <div className="container hero__stripInner">
          {[
            { icon: 'shield', text: brand.insurance },
            { icon: 'van', text: 'Fully equipped mobile workshop' },
            { icon: 'clock', text: brand.hours },
            { icon: 'pin', text: brand.claim },
          ].map((item, i) => (
            <div className="hero__stripItem" key={item.text} data-reveal style={{ '--i': i } as React.CSSProperties}>
              <Icon name={item.icon as 'shield'} size={17} />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
