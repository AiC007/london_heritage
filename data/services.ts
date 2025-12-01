import { Service } from '@/lib/types';

export const services: Service[] = [
  {
    id: 'painting-restoration',
    name: 'Heritage Painting & Restoration',
    slug: 'painting-restoration',
    shortDescription: 'Expert heritage painting for period properties, using traditional techniques and authentic materials.',
    featured: true,
  },
  {
    id: 'brick-restoration',
    name: 'Brick Restoration',
    slug: 'brick-restoration',
    shortDescription: 'Specialist brick restoration for Victorian and Georgian properties, including repointing and cleaning.',
    featured: true,
  },
  {
    id: 'wood-restoration',
    name: 'Wood Restoration & Polishing',
    slug: 'wood-restoration-polishing',
    shortDescription: 'Traditional wood restoration, French polishing, and refinishing for period interiors.',
    featured: true,
  },
  {
    id: 'lime-plaster',
    name: 'Lime Plaster & Render',
    slug: 'lime-plaster-render',
    shortDescription: 'Breathable lime plaster and render for heritage buildings, ensuring structural integrity.',
    featured: true,
  },
  {
    id: 'sash-windows',
    name: 'Sash Window Restoration',
    slug: 'sash-window-restoration',
    shortDescription: 'Complete sash window restoration, draught-proofing, and decoration for period homes.',
    featured: true,
  },
  {
    id: 'wallpaper',
    name: 'Wallpaper Hanging',
    slug: 'wallpaper-hanging',
    shortDescription: 'Professional wallpaper hanging including period patterns, hand-blocked papers, and luxury finishes.',
    featured: true,
  },
  {
    id: 'exterior-painting',
    name: 'Exterior Painting',
    slug: 'exterior-painting',
    shortDescription: 'Exterior decoration for heritage properties using conservation-approved paints and techniques.',
    featured: true,
  },
  {
    id: 'drone-pressure-washing',
    name: 'Drone & Pressure Washing',
    slug: 'drone-pressure-washing',
    shortDescription: 'Advanced drone-assisted surveys and sensitive pressure washing for heritage buildings.',
    featured: false,
  },
];

export const getServiceBySlug = (slug: string): Service | undefined => {
  return services.find((service) => service.slug === slug);
};

export const getFeaturedServices = (): Service[] => {
  return services.filter((service) => service.featured);
};
