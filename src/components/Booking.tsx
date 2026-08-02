import { useState } from 'react';
import { booking, brand, symptoms, whenOptions } from '../content';
import { Icon } from './Icon';
import type { SearchState } from './SearchPanel';

type Props = { search: SearchState };
type Status = 'idle' | 'sending' | 'done' | 'error';

/* Same origin when a Worker is serving the site. On a static host
   set VITE_ENQUIRY_ENDPOINT to the deployed Worker; with neither,
   the form falls back to a prefilled email rather than pretending. */
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/enquiry';

const mailtoFor = (data: Record<string, unknown>) => {
  const lines = Object.entries(data)
    .filter(([, v]) => typeof v === 'string' && v.trim())
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
  return `mailto:${brand.email}?subject=${encodeURIComponent(
    'Diagnostic enquiry',
  )}&body=${encodeURIComponent(lines)}`;
};

export function Booking({ search }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [touched, setTouched] = useState(false);
  const [fallback, setFallback] = useState('');
  const f = booking.fields;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setTouched(true);
    if (!data.name || !data.contact || !data.postcode) return;

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('done');
      form.reset();
    } catch {
      setFallback(mailtoFor(data));
      setStatus('error');
    }
  };

  return (
    <section className="section book" id="book">
      <div className="container book__grid">
        <div className="book__aside">
          <div className="stack">
            <p className="overline" data-reveal>
              {booking.eyebrow}
            </p>
            <h2 className="h1" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              {booking.title}
            </h2>
            <p className="lede" data-reveal style={{ '--i': 2 } as React.CSSProperties}>
              {booking.lede}
            </p>

            <ul className="ticks ticks--pass book__reassure" data-reveal style={{ '--i': 3 } as React.CSSProperties}>
              {booking.reassure.map((r) => (
                <li key={r}>
                  <Icon name="check" size={16} />
                  <span>{r}</span>
                </li>
              ))}
            </ul>

            <div className="book__contact" data-reveal style={{ '--i': 4 } as React.CSSProperties}>
              <a className="book__contactRow" href={brand.phoneHref}>
                <span className="icon-tile icon-tile--sm">
                  <Icon name="phone" size={16} />
                </span>
                <span>
                  <span className="h4">{brand.phone}</span>
                  <span className="caption">{brand.hours}</span>
                </span>
              </a>
              <a className="book__contactRow" href={brand.whatsapp} target="_blank" rel="noreferrer">
                <span className="icon-tile icon-tile--sm">
                  <Icon name="chat" size={16} />
                </span>
                <span>
                  <span className="h4">WhatsApp</span>
                  <span className="caption">Send a photo of the dash and we will read it</span>
                </span>
              </a>
              <a className="book__contactRow" href={`mailto:${brand.email}`}>
                <span className="icon-tile icon-tile--sm">
                  <Icon name="mail" size={16} />
                </span>
                <span>
                  <span className="h4">{brand.email}</span>
                  <span className="caption">Trade and fleet enquiries</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="book__panel" data-reveal>
          {status === 'done' ? (
            <div className="book__done">
              <span className="icon-tile icon-tile--pass">
                <Icon name="check" size={22} />
              </span>
              <h3 className="h2">{booking.successTitle}</h3>
              <p className="body">{booking.successBody}</p>
              <button className="btn btn--secondary" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <form className="book__form" onSubmit={submit} noValidate>
              <div className="book__row">
                <Field label={f.name} name="name" required touched={touched} placeholder="Alex Morgan" />
                <Field
                  label={f.contact}
                  name="contact"
                  required
                  touched={touched}
                  placeholder="07700 900000"
                />
              </div>

              <div className="book__row">
                <Field
                  label={f.postcode}
                  name="postcode"
                  required
                  touched={touched}
                  defaultValue={search.postcode}
                  placeholder="B1 1AA"
                  uppercase
                />
                <Field label={f.reg} name="reg" placeholder="AB12 CDE" uppercase />
              </div>

              <Field label={f.vehicle} name="vehicle" placeholder="BMW 320d, 2017" />

              <div className="book__row">
                <SelectField
                  label={f.symptom}
                  name="symptom"
                  placeholder="Pick the closest"
                  options={[...symptoms]}
                  initial={search.symptom}
                />
                <SelectField
                  label={f.when}
                  name="when"
                  placeholder="Any day"
                  options={[...whenOptions]}
                  initial={search.when}
                />
              </div>

              <label className="field">
                <span className="field__label">{f.notes}</span>
                <textarea name="notes" placeholder="When it happens, what it sounds like, anything a garage has already told you" />
              </label>

              {status === 'error' && (
                <div className="book__fallback">
                  <p className="field-error">{booking.errorBody}</p>
                  <div className="row">
                    <a className="btn btn--secondary btn--sm" href={fallback}>
                      <Icon name="mail" size={15} />
                      Send it by email instead
                    </a>
                    <a className="btn btn--secondary btn--sm" href={brand.phoneHref}>
                      <Icon name="phone" size={15} />
                      {brand.phone}
                    </a>
                  </div>
                </div>
              )}

              <div className="book__submit">
                <button className="btn btn--primary btn--lg" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? booking.sending : booking.submit}
                  <span className="btn__icon btn__icon--arrow">
                    <Icon name="arrow" size={17} />
                  </span>
                </button>
                <span className="caption">Usually answered within the hour, Mon to Sat.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function SelectField({
  label,
  name,
  placeholder,
  options,
  initial,
}: {
  label: string;
  name: string;
  placeholder: string;
  options: string[];
  initial?: string;
}) {
  const [value, setValue] = useState(initial ?? '');

  return (
    <label className="field field--select">
      <span className="field__label">{label}</span>
      <select
        name={name}
        value={value}
        data-empty={value === ''}
        onChange={(e) => setValue(e.target.value)}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
  touched,
  defaultValue,
  uppercase,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  touched?: boolean;
  defaultValue?: string;
  uppercase?: boolean;
}) {
  const [value, setValue] = useState(defaultValue ?? '');
  const invalid = !!required && !!touched && value.trim() === '';

  return (
    <label className={`field${invalid ? ' field--error' : ''}`}>
      <span className="field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      <input
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(uppercase ? e.target.value.toUpperCase() : e.target.value)}
        aria-invalid={invalid}
      />
    </label>
  );
}
