import { brand, nav } from '../content';
import { Icon } from './Icon';
import { SearchPanel, type SearchState } from './SearchPanel';

type Props = {
  search: SearchState;
  onSearch: (next: SearchState) => void;
  onSubmit: () => void;
};

export function Header({ search, onSearch, onSubmit }: Props) {
  return (
    <header className="hdr">
      <div className="hdr__plate" />
      <div className="hdr__inner container">
        <a className="hdr__brand" href="#top" aria-label={`${brand.name} home`}>
          <span className="hdr__mark">
            <Icon name="bolt" size={17} />
          </span>
          <span className="hdr__word">
            <span className="hdr__name">{brand.name}</span>
            <span className="hdr__role">{brand.role}</span>
          </span>
        </a>

        <nav className="hdr__nav" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} className="hdr__link" href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hdr__side">
          <a className="hdr__phone" href={brand.phoneHref}>
            <Icon name="phone" size={15} />
            <span>{brand.phone}</span>
          </a>
          <a className="btn btn--dark btn--sm" href="#book">
            Book a visit
          </a>
        </div>
      </div>

      {/* The morphing panel lives here and is pushed down onto its
          hero slot by --morph-y. One element, two layouts. */}
      <div className="hdr__morph">
        <div className="container hdr__morphInner">
          <SearchPanel value={search} onChange={onSearch} onSubmit={onSubmit} />
        </div>
      </div>
    </header>
  );
}
