import { useState } from 'react';
import { coverage } from '../content';
import { cities, milesToPx, project } from '../data/cities';
import { Icon } from './Icon';

/* Labels sit on the western side of each ring, the one part of
   the map with no cities in it. */
const RINGS = [
  { miles: 25, label: true },
  { miles: 50, label: true },
  { miles: 100, label: true },
  { miles: 150, label: false },
];

export function Coverage() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="section" id="coverage">
      <div className="container cov">
        <div className="cov__text">
          <div className="section__head">
            <p className="overline" data-reveal>
              Coverage
            </p>
            <h2 className="h1" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              {coverage.headline}
            </h2>
            <p className="lede" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              {coverage.lede}
            </p>
          </div>

          <ul className="cov__list">
            {coverage.regions.map((r, i) => (
              <li
                key={r.name}
                className="cov__region"
                data-active={active === r.name}
                data-reveal
                style={{ '--i': i } as React.CSSProperties}
                onMouseEnter={() => setActive(r.name)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(r.name)}
                onBlur={() => setActive(null)}
                tabIndex={0}
              >
                <div className="cov__regionMain">
                  <span className="h4">{r.name}</span>
                  <span className="body--tight">{r.places}</span>
                </div>
                <span className="pill pill--muted cov__tone">{r.tone}</span>
              </li>
            ))}
          </ul>

          <p className="caption cov__note">
            <Icon name="pin" size={14} />
            {coverage.radiusNote}
          </p>
        </div>

        <div className="cov__mapWrap" data-reveal>
          <div className="cov__map">
            <svg viewBox="-150 -175 300 300" role="img" aria-label="Coverage map centred on Birmingham">
              <defs>
                <radialGradient id="covGlow" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="var(--brand-600)" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="var(--brand-600)" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="0" cy="0" r={milesToPx(150)} fill="url(#covGlow)" />

              {RINGS.map((ring) => (
                <g key={ring.miles}>
                  <circle className="cov__ring" cx="0" cy="0" r={milesToPx(ring.miles)} />
                  {ring.label && (
                    <text className="cov__ringLabel" x={-milesToPx(ring.miles) + 4} y="-3">
                      {ring.miles}mi
                    </text>
                  )}
                </g>
              ))}

              <line className="cov__axis" x1="-150" y1="0" x2="150" y2="0" />
              <line className="cov__axis" x1="0" y1="-175" x2="0" y2="125" />

              {cities.map((c) => {
                const p = project(c.lat, c.lon);
                const on = !active || active === c.region;
                return (
                  <g
                    key={c.name}
                    className="cov__city"
                    data-on={on}
                    data-hub={!!c.hub}
                    data-named={!!c.major || active === c.region}
                    transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}
                  >
                    {c.hub && <circle className="cov__pulse" r="7" />}
                    <circle className="cov__dot" r={c.hub ? 4.5 : 2.8} />
                    <text className="cov__label" x="7" y="3.2">
                      {c.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="cov__legend">
            <span className="tag">
              <span className="tag__dot" />
              Base, Birmingham
            </span>
            <span className="caption">Rings show driving radius in miles</span>
          </div>
        </div>
      </div>
    </section>
  );
}
