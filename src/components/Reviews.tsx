import { reviews } from '../content';
import { Icon, Stars } from './Icon';

export function Reviews() {
  const lane = [...reviews, ...reviews];

  return (
    <section className="section section--tight rev" id="reviews">
      <div className="container">
        <div className="section__head section__head--split">
          <div className="section__headline">
            <p className="overline" data-reveal>
              Reviews
            </p>
            <h2 className="h1" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              What people say afterwards
            </h2>
          </div>
          <div className="rev__score" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
            <span className="num rev__scoreValue">4.93</span>
            <div className="stack stack--sm">
              <Stars n={5} size={15} />
              <span className="caption">316 completed jobs, verified on booking</span>
            </div>
          </div>
        </div>
      </div>

      <div className="rev__lane" aria-label="Customer reviews">
        <div className="rev__track">
          {lane.map((r, i) => (
            <figure className="card rev__card" key={`${r.name}-${i}`} aria-hidden={i >= reviews.length}>
              <Icon name="quote" size={22} className="rev__quote" />
              <blockquote className="rev__text">{r.quote}</blockquote>
              <figcaption className="rev__by">
                <span className="avatar">{r.name.charAt(0)}</span>
                <span className="rev__byText">
                  <span className="h4">{r.name}</span>
                  <span className="caption">
                    {r.place} · {r.car}
                  </span>
                </span>
                <Stars n={r.rating} size={13} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
