import { Icon, type IconName } from './Icon';

const points: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'chip',
    title: 'Dealer level equipment',
    body: 'Manufacturer software, an oscilloscope and a smoke machine on board. Not a £40 code reader from a parts shop.',
  },
  {
    icon: 'clipboard',
    title: 'An answer in writing',
    body: 'Fault, cause, fix and cost. Yours to keep and take to any garage, or to hand back to the seller as leverage.',
  },
  {
    icon: 'shield',
    title: 'Nothing to sell you',
    body: 'We are not trying to fill a ramp on Tuesday. If a fault can safely wait, we will say so and charge you nothing for the advice.',
  },
];

export function Assurance() {
  return (
    <section className="section section--invert assure">
      <div className="container">
        <div className="assure__head">
          <h2 className="h1 assure__title" data-reveal>
            A diagnosis you can act on, not a list of parts to try
          </h2>
          <p className="assure__lede" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
            Most fault finding goes wrong in the same way: parts are swapped until the light stays
            off, and the bill grows with every guess. We test first and replace once.
          </p>
        </div>

        <div className="grid grid--3 assure__grid">
          {points.map((p, i) => (
            <div className="assure__item" key={p.title} data-reveal style={{ '--i': i } as React.CSSProperties}>
              <span className="assure__icon">
                <Icon name={p.icon} size={20} />
              </span>
              <h3 className="h3">{p.title}</h3>
              <p className="assure__body">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="assure__foot" data-reveal>
          <a className="btn btn--onDark btn--lg" href="#book">
            Book a diagnostic visit
            <span className="btn__icon btn__icon--arrow">
              <Icon name="arrow" size={17} />
            </span>
          </a>
          <span className="assure__footNote">Free callout inside 25 miles of Birmingham</span>
        </div>
      </div>
    </section>
  );
}
