/* ============================================================
   ICONS — solid only. Filled shapes, no strokes, one weight,
   drawn on a 24 grid so they optically match at every size.
   ============================================================ */

type Props = {
  name: IconName;
  size?: number;
  className?: string;
};

export type IconName =
  | 'scan'
  | 'chip'
  | 'clipboard'
  | 'bolt'
  | 'radar'
  | 'battery'
  | 'arrow'
  | 'arrowUp'
  | 'check'
  | 'star'
  | 'phone'
  | 'mail'
  | 'chat'
  | 'search'
  | 'pin'
  | 'clock'
  | 'shield'
  | 'van'
  | 'close'
  | 'quote';

const paths: Record<IconName, string> = {
  // Fault reading: a dial with a needle. A car-in-brackets glyph
  // was tried first and read as a smudge at 20px.
  scan: 'M3 16a9 9 0 0 1 18 0h-2.6a6.4 6.4 0 0 0-12.8 0H3Zm6.9-2.2 5.4-4.2a1 1 0 0 1 1.4 1.4l-4.2 5.4a1.6 1.6 0 0 1-2.6-2.6Z',
  // Module coding: a chip
  chip: 'M9 2h1.5v2h3V2H15v2h1a3 3 0 0 1 3 3v1h2v1.5h-2v3h2V14h-2v1a3 3 0 0 1-3 3h-1v2h-1.5v-2h-3v2H9v-2H8a3 3 0 0 1-3-3v-1H3v-1.5h2v-3H3V8h2V7a3 3 0 0 1 3-3h1V2Zm-.5 7a.5.5 0 0 0-.5.5v5c0 .3.2.5.5.5h7a.5.5 0 0 0 .5-.5v-5a.5.5 0 0 0-.5-.5h-7Z',
  // Written report
  clipboard:
    'M9 2h6a1 1 0 0 1 1 1v1h1.5A2.5 2.5 0 0 1 20 6.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19.5v-13A2.5 2.5 0 0 1 6.5 4H8V3a1 1 0 0 1 1-1Zm-2 9.25h10v-1.5H7v1.5Zm0 4h10v-1.5H7v1.5Zm0 4h6.5v-1.5H7v1.5ZM9.5 4.5v1h5v-1h-5Z',
  // Electrical
  bolt: 'M13.6 2 5.2 13.1a.6.6 0 0 0 .5 1h4.1l-1.5 7.5a.6.6 0 0 0 1.1.4l8.4-11.1a.6.6 0 0 0-.5-1h-4.1l1.5-7.5a.6.6 0 0 0-1.1-.4Z',
  // ADAS radar
  radar:
    'M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-8-8V2Zm0 4a6 6 0 1 0 6 6h-2a4 4 0 1 1-4-4V6Zm0 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm2.9-7.6 1.5-1.6A11.9 11.9 0 0 1 23 11.9h-2.2a9.7 9.7 0 0 0-5.9-9.5Z',
  // EV: a charging plug. A battery outline collapsed into a solid
  // block at small sizes and stopped reading as anything.
  battery:
    'M7 2h2.3v4.6H7V2Zm7.7 0H17v4.6h-2.3V2ZM5.4 8.1h13.2v3.3a6.6 6.6 0 0 1-5.5 6.5V22h-2.2v-4.1a6.6 6.6 0 0 1-5.5-6.5V8.1Z',
  arrow: 'M13.2 4.4 12.1 5.5l5.7 5.7H3v1.6h14.8l-5.7 5.7 1.1 1.1L21 12l-7.8-7.6Z',
  arrowUp: 'M12 3 4.4 10.8l1.1 1.1 5.7-5.7V21h1.6V6.2l5.7 5.7 1.1-1.1L12 3Z',
  check: 'M9.6 16.2 5.4 12l-1.4 1.4 5.6 5.6L20.4 7.8 19 6.4 9.6 16.2Z',
  star: 'M12 2.6l2.6 6.2 6.7.5-5.1 4.4 1.6 6.5L12 16.7l-5.8 3.5 1.6-6.5L2.7 9.3l6.7-.5L12 2.6Z',
  phone:
    'M6.6 3h2.6a1 1 0 0 1 1 .8l.8 3.5a1 1 0 0 1-.5 1.1L8.9 9.5a12.5 12.5 0 0 0 5.6 5.6l1.1-1.6a1 1 0 0 1 1.1-.4l3.5.8a1 1 0 0 1 .8 1v2.6A3.5 3.5 0 0 1 17.5 21C9.5 21 3 14.5 3 6.5A3.5 3.5 0 0 1 6.6 3Z',
  mail: 'M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v.4l-9 5.3-9-5.3v-.4Zm0 2.5 8.6 5.1a.8.8 0 0 0 .8 0L21 8v10.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V8Z',
  chat: 'M12 3c5 0 9 3.4 9 7.7 0 4.2-4 7.6-9 7.6a11 11 0 0 1-2.6-.3l-4.6 2.3a.5.5 0 0 1-.7-.6l1-3.6C3.5 14.8 3 12.8 3 10.7 3 6.4 7 3 12 3Z',
  search:
    'M10.5 3a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm6.4 10.5 4.4 4.4-1.4 1.4-4.4-4.4 1.4-1.4Z',
  pin: 'M12 2c4 0 7 3 7 6.9 0 4.6-5.3 11.3-6.4 12.6a.8.8 0 0 1-1.2 0C10.3 20.2 5 13.5 5 8.9 5 5 8 2 12 2Zm0 4.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2Z',
  clock: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-.8 4v6.6l5 3 .8-1.4-4.2-2.5V6h-1.6Z',
  shield:
    'M12 2 4 5v6.5c0 4.7 3.3 8.9 8 10.5 4.7-1.6 8-5.8 8-10.5V5l-8-3Zm-1.2 14-3.6-3.6 1.4-1.4 2.2 2.2 5-5 1.4 1.4-6.4 6.4Z',
  van: 'M2 6.5A1.5 1.5 0 0 1 3.5 5h9A1.5 1.5 0 0 1 14 6.5V8h2.8a2 2 0 0 1 1.7 1l2.2 3.6a2 2 0 0 1 .3 1V16a1 1 0 0 1-1 1h-1a3 3 0 0 0-6 0H9a3 3 0 0 0-6 0H2.8a.8.8 0 0 1-.8-.8V6.5ZM14 9.5v2.9h5.2L17.4 9.5H14ZM6 15.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Zm10 0a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Z',
  close: 'M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7l1.4-1.4 6.3 6.3 6.3-6.3 1.4 1.4Z',
  quote:
    'M9.4 5C6.3 6.6 4.4 9.4 4.4 13v6h7v-7H7.9c0-2.4.9-4 2.9-5.1L9.4 5Zm10 0c-3.1 1.6-5 4.4-5 8v6h7v-7h-3.5c0-2.4.9-4 2.9-5.1L19.4 5Z',
};

export function Icon({ name, size = 20, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      strokeWidth={0}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Stars({ n = 5, size = 14 }: { n?: number; size?: number }) {
  return (
    <span className="stars" aria-label={`${n} out of 5`}>
      {Array.from({ length: n }, (_, i) => (
        <Icon key={i} name="star" size={size} />
      ))}
    </span>
  );
}
