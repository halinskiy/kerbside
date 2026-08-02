/* ============================================================
   ALL COPY, PRICES AND CONTACT DETAILS LIVE HERE.
   Placeholder data for now. Swap the strings, nothing else.
   Phone numbers use the Ofcom 07700 900xxx drama range so they
   can never dial a real person by accident.
   ============================================================ */

export const brand = {
  name: 'Kerbside',
  legalName: 'Kerbside Mobile Diagnostics Ltd',
  role: 'Mobile vehicle diagnostics',
  claim: 'We come to the car. Britain wide.',
  phone: '07700 900118',
  phoneHref: 'tel:+447700900118',
  whatsapp: 'https://wa.me/447700900118',
  email: 'hello@kerbside.co.uk',
  hours: 'Mon to Sat, 07:00 until 20:00',
  base: 'Birmingham',
  companyNo: '00000000',
  vat: 'GB 000 0000 00',
  insurance: 'Public liability cover £2m',
} as const;

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'How it works', href: '#how' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
] as const;

export const hero = {
  eyebrow: 'Mobile diagnostics, Britain wide',
  title: ['The garage', 'comes to you'],
  lede: 'Dealer level fault finding on your driveway, at the office car park or at the roadside. Same day slots across most of England and Wales.',
  proof: [
    { value: '4,200+', label: 'vehicles read' },
    { value: '38 min', label: 'average on site' },
    { value: '4.93', label: 'rating over 316 jobs' },
  ],
} as const;

export const searchFields = {
  postcodeLabel: 'Where',
  postcodePlaceholder: 'Postcode, e.g. B1 1AA',
  serviceLabel: 'What is wrong',
  servicePlaceholder: 'Pick a symptom',
  whenLabel: 'When',
  whenPlaceholder: 'Any day this week',
  action: 'Check availability',
} as const;

export const symptoms = [
  'Engine management light',
  'Car will not start',
  'Warning light I cannot identify',
  'Rough running or misfire',
  'Electrical gremlin',
  'Before I buy this car',
  'Something else',
] as const;

export const whenOptions = [
  'Today if possible',
  'Tomorrow',
  'Any day this week',
  'Next week',
  'Flexible',
] as const;

export type Service = {
  id: string;
  icon: 'scan' | 'chip' | 'clipboard' | 'bolt' | 'radar' | 'battery';
  name: string;
  summary: string;
  price: string;
  duration: string;
  detail: string;
  includes: string[];
  suits: string;
};

export const services: Service[] = [
  {
    id: 'fault-codes',
    icon: 'scan',
    name: 'Fault code diagnosis',
    summary: 'Every module read, then the fault traced back to the part that actually caused it.',
    price: 'from £89',
    duration: 'about 60 min',
    detail:
      'A code reader tells you which circuit complained. It does not tell you why. We read all modules, look at live data while the fault is happening and test the suspect circuit before anyone spends money on parts.',
    includes: [
      'Full system scan, every module, not just the engine',
      'Live data and freeze frame captured while the fault repeats',
      'Circuit and component testing on the suspect part',
      'Written report with the fault, the cause and the fix',
      'Codes cleared and a road test to confirm',
    ],
    suits: 'Engine light, limp mode, a warning you cannot place',
  },
  {
    id: 'coding',
    icon: 'chip',
    name: 'Module coding and programming',
    summary: 'New part fitted and the car refuses to accept it. We write it in properly.',
    price: 'from £120',
    duration: 'about 90 min',
    detail:
      'Most modules built after 2010 will not simply plug in. They need coding to the vehicle, adaptation values reset and in many cases a software level matched to the rest of the network.',
    includes: [
      'Component protection removal and part adaptation',
      'Key programming and immobiliser matching',
      'Steering angle, throttle and DPF adaptation resets',
      'Retrofit coding for factory fitted options',
      'Battery registration after replacement',
    ],
    suits: 'New ECU, new battery, new key, retrofit kit',
  },
  {
    id: 'pre-purchase',
    icon: 'clipboard',
    name: 'Pre purchase inspection',
    summary: 'We meet you at the seller and read what the advert leaves out.',
    price: 'from £149',
    duration: 'about 90 min',
    detail:
      'A history check covers paperwork. It says nothing about a cleared airbag fault, a battery at forty percent health or a gearbox that has been adapting around a problem for two years. We check the car in front of you, before the money moves.',
    includes: [
      'Full module scan including cleared and pending codes',
      'Mileage cross check against every stored module',
      'Paint depth readings on all panels',
      'Road test with live data logging',
      'Photo report sent within two hours, negotiate with it',
    ],
    suits: 'Private sale, forecourt purchase, auction collection',
  },
  {
    id: 'electrical',
    icon: 'bolt',
    name: 'Electrical fault finding',
    summary: 'Intermittent, weather dependent, only on Tuesdays. Those ones.',
    price: 'from £110',
    duration: 'from 90 min',
    detail:
      'Parasitic drains, chafed looms and corroded earths do not store a helpful code. They need current draw measurement, voltage drop testing and an oscilloscope on the network while the fault appears.',
    includes: [
      'Parasitic drain testing down to individual fuses',
      'Voltage drop and earth integrity checks',
      'CAN, LIN and FlexRay bus analysis on a scope',
      'Wiring repair on site where the loom allows',
      'Findings written up with scope traces attached',
    ],
    suits: 'Flat battery every morning, lights that flicker, dead modules',
  },
  {
    id: 'adas',
    icon: 'radar',
    name: 'ADAS and sensor health check',
    summary: 'Camera, radar and parking sensors verified after a screen or bumper change.',
    price: 'from £95',
    duration: 'about 60 min',
    detail:
      'A windscreen swap or a light knock to the bumper puts the forward camera and radar out of tolerance. The dash often shows nothing at all. We read the alignment values and tell you whether a full calibration is needed.',
    includes: [
      'Camera and radar alignment values read and logged',
      'Parking sensor and blind spot module testing',
      'Fault history from every assistance module',
      'Written statement of alignment for your insurer',
      'Referral to a calibration rig only if it is genuinely needed',
    ],
    suits: 'After a windscreen, bumper or suspension change',
  },
  {
    id: 'ev',
    icon: 'battery',
    name: 'EV and hybrid battery report',
    summary: 'True state of health per module, not the number on the dashboard.',
    price: 'from £129',
    duration: 'about 75 min',
    detail:
      'The range readout is an estimate shaped by recent driving. The battery management system holds the real figures: cell balance, degradation and how hard the pack has been charged over its life.',
    includes: [
      'State of health read from the battery management system',
      'Cell and module balance with the weakest cells listed',
      'Rapid charge count and thermal event history',
      'Charging system and on board charger tests',
      'Report you can hand to a buyer or a warranty claim',
    ],
    suits: 'Buying used electric, warranty dispute, range that dropped',
  },
];

export const steps = [
  {
    n: '01',
    title: 'Tell us the postcode and the symptom',
    body: 'Thirty seconds, no account. If we cannot help we will say so before you pay anything.',
  },
  {
    n: '02',
    title: 'Pick a slot that suits you',
    body: 'Two hour arrival windows, seven days a week. Same day is usually available if you ask before noon.',
  },
  {
    n: '03',
    title: 'We arrive and work on the vehicle where it stands',
    body: 'Driveway, work car park, roadside or the seller forecourt. The van carries dealer level equipment for most makes.',
  },
  {
    n: '04',
    title: 'You get the answer in writing',
    body: 'What the fault is, what caused it, what it costs to fix and whether it is safe to drive until then. Yours to take to any garage.',
  },
] as const;

export const stepsAside = {
  note: 'Nine jobs in ten are answered on the first visit. The rest get a second visit at no extra callout.',
  figures: [
    { value: '38 min', label: 'typical time on site' },
    { value: '2 hours', label: 'arrival window, not a full day' },
  ],
} as const;

export const coverage = {
  headline: 'Where we work',
  lede: 'Based in the Midlands, out on the road every day. Anything past the free radius carries a mileage charge quoted before you book.',
  radiusNote: 'Free callout inside 25 miles of Birmingham',
  regions: [
    { name: 'West Midlands', places: 'Birmingham, Coventry, Wolverhampton, Solihull, Dudley', tone: 'Daily' },
    { name: 'East Midlands', places: 'Leicester, Nottingham, Derby, Northampton', tone: 'Daily' },
    { name: 'North West', places: 'Manchester, Liverpool, Stoke, Chester', tone: 'Most days' },
    { name: 'Yorkshire', places: 'Leeds, Sheffield, Bradford, York', tone: 'Most days' },
    { name: 'South East and London', places: 'London, Oxford, Reading, Milton Keynes', tone: 'Twice weekly' },
    { name: 'South West and Wales', places: 'Bristol, Gloucester, Cardiff, Swansea', tone: 'Twice weekly' },
  ],
} as const;

export const pricing = {
  headline: 'What it costs',
  lede: 'One diagnostic fee, quoted before we set off. No hourly meter running while you watch, and the fee comes off the repair if we carry it out.',
  plans: [
    {
      id: 'standard',
      name: 'Standard visit',
      price: '£89',
      unit: 'per vehicle',
      pitch: 'Booked in for a day that suits you, inside the free radius.',
      features: [
        'Full system scan, all modules',
        'Written report the same day',
        'Two hour arrival window',
        'Up to 60 minutes on site',
      ],
      cta: 'Book a standard visit',
      featured: false,
    },
    {
      id: 'priority',
      name: 'Same day priority',
      price: '£139',
      unit: 'per vehicle',
      pitch: 'Car is off the road and it needs to be back on it today.',
      features: [
        'Everything in a standard visit',
        'Arrival inside four hours',
        'Roadside and car park jobs accepted',
        'Up to 90 minutes on site',
        'Phone follow up with your garage if you want one',
      ],
      cta: 'Get a same day slot',
      featured: true,
    },
    {
      id: 'trade',
      name: 'Trade and fleet',
      price: 'from £65',
      unit: 'per vehicle, monthly account',
      pitch: 'Dealers, body shops and fleets with volume through the door.',
      features: [
        'Account billing, thirty day terms',
        'Priority booking on the same day',
        'Bulk pre purchase inspections',
        'Coding and programming at trade rate',
        'Named contact and direct line',
      ],
      cta: 'Open a trade account',
      featured: false,
    },
  ],
  footnote:
    'Mileage outside the free radius is charged at 45p a mile and always quoted first. Parts and repairs are separate and never start without your say so.',
} as const;

export const reviews = [
  {
    quote:
      'Three garages replaced parts and the light came straight back. Kerbside found a chafed wire behind the engine loom in under an hour and charged less than any of the guesses.',
    name: 'Sarah T',
    place: 'Solihull',
    car: 'BMW 320d',
    rating: 5,
  },
  {
    quote:
      'Booked a pre purchase check on a car in Leeds. Turned out the airbag fault had been cleared the morning of the viewing. Saved me a very expensive weekend.',
    name: 'Michael O',
    place: 'Leeds',
    car: 'Audi A4',
    rating: 5,
  },
  {
    quote:
      'Battery kept going flat and nobody could tell me why. Traced to a boot module staying awake. Report was in my inbox before the van had left the street.',
    name: 'Priya R',
    place: 'Coventry',
    car: 'Land Rover Discovery',
    rating: 5,
  },
  {
    quote:
      'We run eleven vans and the account has paid for itself. Faults get read the same day and the drivers do not lose a shift sitting at a garage.',
    name: 'Dan H',
    place: 'Wolverhampton',
    car: 'Fleet, Transit Custom',
    rating: 5,
  },
  {
    quote:
      'Bought a used electric car and wanted the real battery health, not the guess on the dash. Got a proper per module report and used it to knock the price down.',
    name: 'Ellie W',
    place: 'Nottingham',
    car: 'Nissan Leaf',
    rating: 5,
  },
  {
    quote:
      'Explained everything in plain English without making me feel daft, and told me one of the two faults could wait. First time anyone has told me not to spend money.',
    name: 'Ken B',
    place: 'Derby',
    car: 'Ford Kuga',
    rating: 5,
  },
] as const;

export const faqs = [
  {
    q: 'Do you fix the fault as well as find it?',
    a: 'Often, yes. Sensors, wiring repairs, batteries and anything that does not need the car lifted can usually be sorted on the same visit. Where it needs a ramp or a stripped engine we tell you exactly what to ask for so no garage can pad the job out.',
  },
  {
    q: 'What if you cannot find anything?',
    a: 'If the fault will not appear and we cannot give you a direction to go in, you pay the callout only and we tell you plainly. That is rare, and we would rather say it than sell you a part on a hunch.',
  },
  {
    q: 'Which makes do you cover?',
    a: 'Volkswagen group, BMW, Mercedes, Ford, Vauxhall, Toyota, the Japanese and Korean makes and most mainstream electric vehicles. Some manufacturers lock security functions to franchised dealers, and we say so before you book rather than after we arrive.',
  },
  {
    q: 'Can you come to a car that will not start?',
    a: 'Yes. That is a large part of the work. Tell us it is a non start when you book so the right equipment and a jump pack are on the van.',
  },
  {
    q: 'Do I need to be there?',
    a: 'It helps for the first ten minutes so you can describe what the car does. After that you can go back inside or back to work. The report and the phone call cover the rest.',
  },
  {
    q: 'Do you work on cars you did not diagnose?',
    a: 'Yes. Plenty of jobs come from people holding another garage quote who want a second opinion before they authorise it.',
  },
  {
    q: 'How do I pay?',
    a: 'Card on site, bank transfer or an account if you are trade. Payment is taken when the work is done, never up front.',
  },
  {
    q: 'Are you insured?',
    a: 'Public liability cover of two million pounds and full tool and equipment cover. Certificates are available on request and are sent to fleet accounts as standard.',
  },
] as const;

export const booking = {
  eyebrow: 'Book a visit',
  title: 'Tell us about the car',
  lede: 'A reply with a price and the next available slot, usually inside the hour during working hours.',
  fields: {
    name: 'Your name',
    contact: 'Phone or email',
    postcode: 'Postcode',
    vehicle: 'Vehicle, make and model',
    reg: 'Registration (optional)',
    symptom: 'What is the car doing',
    when: 'When suits you',
    notes: 'Anything else we should know',
  },
  submit: 'Request a slot',
  sending: 'Sending',
  successTitle: 'Request received',
  successBody: 'We will come back to you with a price and a slot. If it is urgent, ring the number above and it will be answered by the person who does the work.',
  errorBody: 'That did not send. Ring or WhatsApp instead and we will sort it out.',
  reassure: [
    'No payment taken now',
    'A person replies, not a bot',
    'Free callout inside 25 miles',
  ],
} as const;

export const footer = {
  blurb:
    'Independent mobile diagnostic technician working across England and Wales. Dealer level equipment, honest answers, written reports you can take anywhere.',
  columns: [
    {
      title: 'Services',
      links: services.map((s) => ({ label: s.name, href: '#services' })),
    },
    {
      title: 'Company',
      links: [
        { label: 'How it works', href: '#how' },
        { label: 'Coverage', href: '#coverage' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Reviews', href: '#reviews' },
        { label: 'Questions', href: '#faq' },
      ],
    },
  ],
  legal: 'Registered in England and Wales. Prices include VAT where applicable.',
} as const;
