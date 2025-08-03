import { Region } from './types';

export const regionData: Region[] = [
  {
    name: 'Europe',
    isExpanded: true,
    countries: [
      { name: 'Amsterdam', code: 'nl', isBase: true, isEnabled: true },
      { name: 'Vienna', code: 'at', isBase: true, isEnabled: true },
      { name: 'London', code: 'gb', isBase: true, isEnabled: true },
      { name: 'Copenhagen', code: 'dk', isBase: true, isEnabled: true },
    ],
  },
  {
    name: 'North America',
    isExpanded: false,
    countries: [
      { name: 'New York', code: 'us', isBase: true, isEnabled: false },
      { name: 'Toronto', code: 'ca', isBase: false, isEnabled: false },
      { name: 'San Francisco', code: 'us', isBase: true, isEnabled: false },
    ],
  },
  {
    name: 'Asia',
    isExpanded: false,
    countries: [
      { name: 'Tokyo', code: 'jp', isBase: true, isEnabled: false },
      { name: 'Singapore', code: 'sg', isBase: true, isEnabled: false },
      { name: 'Seoul', code: 'kr', isBase: false, isEnabled: false },
    ],
  },
  {
    name: 'Africa',
    isExpanded: false,
    countries: [
      { name: 'Cape Town', code: 'za', isBase: true, isEnabled: false },
      { name: 'Nairobi', code: 'ke', isBase: false, isEnabled: false },
    ],
  },
  {
    name: 'Oceania',
    isExpanded: false,
    countries: [
      { name: 'Sydney', code: 'au', isBase: true, isEnabled: false },
      { name: 'Auckland', code: 'nz', isBase: true, isEnabled: false },
    ],
  },
];
