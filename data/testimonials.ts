import { Testimonial } from '@/lib/types';

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'James Pemberton',
    location: 'Chelsea SW3',
    rating: 5,
    text: 'London Heritage Decorating transformed our Victorian townhouse on Cheyne Walk. Their attention to period detail and knowledge of conservation requirements was exceptional. Highly recommended for anyone with a listed property.',
    serviceType: 'Heritage Painting & Restoration',
    date: '2024-11-15',
  },
  {
    id: '2',
    name: 'Sarah Mitchell',
    location: 'Belgravia SW1X',
    rating: 5,
    text: 'We needed specialist brick restoration for our Georgian terrace and LHD delivered outstanding results. They worked seamlessly with RBKC conservation officers and the finish is beautiful.',
    serviceType: 'Brick Restoration',
    date: '2024-10-22',
  },
  {
    id: '3',
    name: 'David & Emma Thompson',
    location: 'Kensington W8',
    rating: 5,
    text: 'After getting several quotes for our sash window restoration, we chose London Heritage Decorating and couldn\'t be happier. Professional, punctual, and the windows look and function perfectly.',
    serviceType: 'Sash Window Restoration',
    date: '2024-09-30',
  },
  {
    id: '4',
    name: 'Lady Arabella Sinclair',
    location: 'Knightsbridge SW1X',
    rating: 5,
    text: 'Exquisite craftsmanship. Their team hung our William Morris wallpaper with such precision and care. The entire interior decoration project was handled with the utmost professionalism.',
    serviceType: 'Wallpaper Hanging',
    date: '2024-11-01',
  },
  {
    id: '5',
    name: 'Robert Chen',
    location: 'Chelsea SW10',
    rating: 5,
    text: 'As a listed building owner, finding decorators who understand heritage requirements is crucial. LHD\'s expertise in lime plaster and traditional materials gave us complete confidence.',
    serviceType: 'Lime Plaster & Render',
    date: '2024-08-18',
  },
];

export const getTestimonialsByService = (serviceType: string): Testimonial[] => {
  return testimonials.filter((testimonial) =>
    testimonial.serviceType?.toLowerCase().includes(serviceType.toLowerCase())
  );
};
