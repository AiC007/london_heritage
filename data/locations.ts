import { Location } from '@/lib/types';

export const locations: Location[] = [
  {
    id: 'chelsea',
    name: 'Chelsea',
    slug: 'chelsea',
    postcodes: ['SW3', 'SW10'],
    description: 'Heritage decorators serving Chelsea, including Kings Road, Cheyne Walk, and Sloane Square.',
    featured: true,
  },
  {
    id: 'belgravia',
    name: 'Belgravia',
    slug: 'belgravia',
    postcodes: ['SW1W', 'SW1X'],
    description: 'Specialist decorators for Belgravia\'s prestigious Georgian townhouses and garden squares.',
    featured: true,
  },
  {
    id: 'kensington',
    name: 'Kensington',
    slug: 'kensington',
    postcodes: ['W8', 'W14'],
    description: 'Expert heritage decorating services throughout Kensington and Holland Park.',
    featured: true,
  },
  {
    id: 'south-kensington',
    name: 'South Kensington',
    slug: 'south-kensington',
    postcodes: ['SW7'],
    description: 'Period property specialists serving South Kensington and the museum district.',
    featured: true,
  },
  {
    id: 'knightsbridge',
    name: 'Knightsbridge',
    slug: 'knightsbridge',
    postcodes: ['SW1X', 'SW7'],
    description: 'High-end decorating services for Knightsbridge properties and mansion blocks.',
    featured: true,
  },
  {
    id: 'mayfair',
    name: 'Mayfair',
    slug: 'mayfair',
    postcodes: ['W1J', 'W1K'],
    featured: false,
  },
  {
    id: 'notting-hill',
    name: 'Notting Hill',
    slug: 'notting-hill',
    postcodes: ['W11'],
    featured: false,
  },
  {
    id: 'westminster',
    name: 'Westminster',
    slug: 'westminster',
    postcodes: ['SW1'],
    featured: false,
  },
];

export const chelseaAreas = [
  'Kings Road',
  'Cheyne Walk',
  'Sloane Square',
  'Chelsea Embankment',
  'Cadogan Square',
  'Worlds End',
  'Chelsea Harbour',
  'Fulham Road',
  'Royal Hospital',
];

export const getLocationBySlug = (slug: string): Location | undefined => {
  return locations.find((location) => location.slug === slug);
};

export const getFeaturedLocations = (): Location[] => {
  return locations.filter((location) => location.featured);
};
