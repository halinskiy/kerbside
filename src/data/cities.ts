/* Real coordinates, so the coverage map is a projection rather
   than a drawing. Region names must match content.coverage. */

export type City = {
  name: string;
  lat: number;
  lon: number;
  region: string;
  hub?: boolean;
  /** Labelled at rest. The rest only label when their region is
      picked, otherwise the Midlands cluster becomes unreadable. */
  major?: boolean;
};

export const CENTRE = { lat: 52.4862, lon: -1.8904 }; // Birmingham

export const cities: City[] = [
  { name: 'Birmingham', lat: 52.4862, lon: -1.8904, region: 'West Midlands', hub: true, major: true },
  { name: 'Coventry', lat: 52.4068, lon: -1.5197, region: 'West Midlands' },
  { name: 'Wolverhampton', lat: 52.5862, lon: -2.1288, region: 'West Midlands' },
  { name: 'Solihull', lat: 52.4118, lon: -1.7776, region: 'West Midlands' },
  { name: 'Leicester', lat: 52.6369, lon: -1.1398, region: 'East Midlands', major: true },
  { name: 'Nottingham', lat: 52.9548, lon: -1.1581, region: 'East Midlands', major: true },
  { name: 'Derby', lat: 52.9225, lon: -1.4746, region: 'East Midlands' },
  { name: 'Northampton', lat: 52.2405, lon: -0.9027, region: 'East Midlands' },
  { name: 'Manchester', lat: 53.4808, lon: -2.2426, region: 'North West', major: true },
  { name: 'Liverpool', lat: 53.4084, lon: -2.9916, region: 'North West', major: true },
  { name: 'Stoke', lat: 53.0027, lon: -2.1794, region: 'North West' },
  { name: 'Chester', lat: 53.1934, lon: -2.8931, region: 'North West' },
  { name: 'Leeds', lat: 53.8008, lon: -1.5491, region: 'Yorkshire', major: true },
  { name: 'Sheffield', lat: 53.3811, lon: -1.4701, region: 'Yorkshire', major: true },
  { name: 'York', lat: 53.96, lon: -1.0873, region: 'Yorkshire', major: true },
  { name: 'London', lat: 51.5074, lon: -0.1278, region: 'South East and London', major: true },
  { name: 'Oxford', lat: 51.752, lon: -1.2577, region: 'South East and London', major: true },
  { name: 'Reading', lat: 51.4543, lon: -0.9781, region: 'South East and London' },
  { name: 'Milton Keynes', lat: 52.0406, lon: -0.7594, region: 'South East and London' },
  { name: 'Bristol', lat: 51.4545, lon: -2.5879, region: 'South West and Wales', major: true },
  { name: 'Gloucester', lat: 51.8642, lon: -2.238, region: 'South West and Wales' },
  { name: 'Cardiff', lat: 51.4816, lon: -3.1791, region: 'South West and Wales' },
  { name: 'Swansea', lat: 51.6214, lon: -3.9436, region: 'South West and Wales' },
];

const PX_PER_DEG = 92;
const MILES_PER_DEG = 69;
const K = Math.cos((CENTRE.lat * Math.PI) / 180);

export const project = (lat: number, lon: number) => ({
  x: (lon - CENTRE.lon) * K * PX_PER_DEG,
  y: -(lat - CENTRE.lat) * PX_PER_DEG,
});

export const milesToPx = (m: number) => (m / MILES_PER_DEG) * PX_PER_DEG;
