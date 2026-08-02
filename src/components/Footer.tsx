import { brand, footer } from '../content';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer className="ftr">
      <div className="container ftr__inner">
        <div className="ftr__brandCol">
          <a className="ftr__brand" href="#top">
            <span className="hdr__mark hdr__mark--onDark">
              <Icon name="bolt" size={17} />
            </span>
            <span className="h3">{brand.name}</span>
          </a>
          <p className="ftr__blurb">{footer.blurb}</p>
          <div className="row ftr__pills">
            <span className="pill pill--onDark">
              <Icon name="shield" size={14} />
              {brand.insurance}
            </span>
            <span className="pill pill--onDark">
              <Icon name="pin" size={14} />
              Based in {brand.base}
            </span>
          </div>
        </div>

        {footer.columns.map((col) => (
          <nav className="ftr__col" key={col.title} aria-label={col.title}>
            <p className="overline ftr__colTitle">{col.title}</p>
            <ul className="stack stack--sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a className="ftr__link" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="ftr__col">
          <p className="overline ftr__colTitle">Get in touch</p>
          <ul className="stack stack--sm">
            <li>
              <a className="ftr__link" href={brand.phoneHref}>
                {brand.phone}
              </a>
            </li>
            <li>
              <a className="ftr__link" href={`mailto:${brand.email}`}>
                {brand.email}
              </a>
            </li>
            <li>
              <a className="ftr__link" href={brand.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
            <li className="ftr__hours">{brand.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container ftr__base">
        <span>
          © {new Date().getFullYear()} {brand.legalName}
        </span>
        <span>{footer.legal}</span>
        <span>
          Company {brand.companyNo} · VAT {brand.vat}
        </span>
      </div>
    </footer>
  );
}
