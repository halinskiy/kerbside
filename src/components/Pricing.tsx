import { pricing } from '../content';
import { Icon } from './Icon';

export function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section__head">
          <p className="overline" data-reveal>
            Pricing
          </p>
          <h2 className="h1" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            {pricing.headline}
          </h2>
          <p className="lede" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            {pricing.lede}
          </p>
        </div>

        <div className="grid grid--3 price">
          {pricing.plans.map((p, i) => (
            <article
              key={p.id}
              className={`card price__card${p.featured ? ' card--featured' : ''}`}
              data-reveal
              style={{ '--i': i } as React.CSSProperties}
            >
              {p.featured && <span className="price__flag">Most booked</span>}

              <div className="price__head">
                <h3 className="h4">{p.name}</h3>
                <p className="body--tight">{p.pitch}</p>
              </div>

              <div className="price__amount">
                <span className="num price__value">{p.price}</span>
                <span className="caption">{p.unit}</span>
              </div>

              <ul className="ticks">
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={16} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                className={`btn btn--block ${p.featured ? 'btn--primary' : 'btn--secondary'}`}
                href="#book"
              >
                {p.cta}
              </a>
            </article>
          ))}
        </div>

        <p className="caption price__foot" data-reveal>
          {pricing.footnote}
        </p>
      </div>
    </section>
  );
}
