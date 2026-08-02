import { useRef } from 'react';
import { Icon } from './Icon';
import { searchFields, symptoms, whenOptions } from '../content';

export type SearchState = { postcode: string; symptom: string; when: string };

type Props = {
  value: SearchState;
  onChange: (next: SearchState) => void;
  onSubmit: () => void;
};

/* ============================================================
   The panel is rendered exactly once. Its two layouts are two
   layers inside the same shell, cross faded by --t, so the
   collapse is one element changing shape and never a swap.
   ============================================================ */

export function SearchPanel({ value, onChange, onSubmit }: Props) {
  const postcodeRef = useRef<HTMLInputElement>(null);

  const set = (k: keyof SearchState) => (v: string) => onChange({ ...value, [k]: v });

  const expand = () => {
    // On mobile the panel is a fixed action bar rather than a morph,
    // so it takes you to the form instead of unfolding in place.
    if (window.matchMedia('(max-width: 900px)').matches) {
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => postcodeRef.current?.focus(), 420);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="search" data-morph-panel onSubmit={submit}>
      {/* ---- expanded layer -------------------------------- */}
      <div className="search__full">
        <label className="search__seg">
          <span className="search__segLabel">{searchFields.postcodeLabel}</span>
          <input
            ref={postcodeRef}
            className="search__segInput"
            placeholder={searchFields.postcodePlaceholder}
            value={value.postcode}
            onChange={(e) => set('postcode')(e.target.value.toUpperCase())}
            autoComplete="postal-code"
            aria-label={searchFields.postcodeLabel}
          />
        </label>

        <span className="search__rule" />

        <label className="search__seg">
          <span className="search__segLabel">{searchFields.serviceLabel}</span>
          <select
            className="search__segInput search__segInput--select"
            data-empty={!value.symptom}
            value={value.symptom}
            onChange={(e) => set('symptom')(e.target.value)}
            aria-label={searchFields.serviceLabel}
          >
            <option value="">{searchFields.servicePlaceholder}</option>
            {symptoms.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <span className="search__rule" />

        <label className="search__seg search__seg--last">
          <span className="search__segLabel">{searchFields.whenLabel}</span>
          <select
            className="search__segInput search__segInput--select"
            data-empty={!value.when}
            value={value.when}
            onChange={(e) => set('when')(e.target.value)}
            aria-label={searchFields.whenLabel}
          >
            <option value="">{searchFields.whenPlaceholder}</option>
            {whenOptions.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </label>

        <button className="search__go" type="submit">
          <Icon name="search" size={18} />
          <span className="search__goLabel">{searchFields.action}</span>
        </button>
      </div>

      {/* ---- compact layer --------------------------------- */}
      <button className="search__compact" type="button" onClick={expand} tabIndex={-1}>
        <span className="search__compactItem">{value.postcode || 'Postcode'}</span>
        <span className="search__compactDot" />
        <span className="search__compactItem">{value.symptom || 'Symptom'}</span>
        <span className="search__compactDot" />
        <span className="search__compactItem search__compactItem--muted">
          {value.when || 'Any day'}
        </span>
        {/* Mobile shows the intent, not three fields it cannot edit. */}
        <span className="search__compactCta">{searchFields.action}</span>
        <span className="search__compactGo">
          <Icon name="search" size={15} />
        </span>
      </button>
    </form>
  );
}
