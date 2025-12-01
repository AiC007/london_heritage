import { Project } from '@/lib/types';

export const projects: Project[] = [
  {
    id: 'victorian-chelsea-townhouse',
    title: 'Victorian Townhouse Restoration',
    slug: 'victorian-chelsea-townhouse',
    description: 'Complete interior restoration of a Grade II listed Victorian townhouse on Cheyne Walk, including lime plaster, sash window restoration, and period-accurate paint finishes.',
    serviceType: 'Heritage Painting & Restoration',
    location: 'Chelsea SW3',
    propertyType: 'Victorian Townhouse',
    imageUrl: '/images/projects/victorian-townhouse.jpg',
    imageAlt: 'Victorian townhouse restoration Chelsea with original sash windows and period features',
    featured: true,
  },
  {
    id: 'georgian-belgravia-brickwork',
    title: 'Georgian Brickwork Restoration',
    slug: 'georgian-belgravia-brickwork',
    description: 'Specialist brick restoration and repointing for a Georgian terrace in Belgravia, using traditional lime mortar and conservation techniques.',
    serviceType: 'Brick Restoration',
    location: 'Belgravia SW1X',
    propertyType: 'Georgian Terrace',
    imageUrl: '/images/projects/georgian-brickwork.jpg',
    imageAlt: 'Georgian brickwork restoration Belgravia period property exterior',
    featured: true,
  },
  {
    id: 'sash-window-kensington',
    title: 'Sash Window Restoration & Decoration',
    slug: 'sash-window-kensington',
    description: 'Full sash window restoration for a Victorian villa in Kensington, including overhauling mechanisms, draught-proofing, and traditional painting.',
    serviceType: 'Sash Window Restoration',
    location: 'Kensington W8',
    propertyType: 'Victorian Villa',
    imageUrl: '/images/projects/sash-windows.jpg',
    imageAlt: 'Restored Victorian sash windows Kensington heritage property',
    featured: true,
  },
  {
    id: 'wallpaper-knightsbridge',
    title: 'Luxury Wallpaper & Interior Decoration',
    slug: 'wallpaper-knightsbridge',
    description: 'Hand-blocked wallpaper hanging and complete interior decoration for a Knightsbridge apartment, featuring William Morris designs.',
    serviceType: 'Wallpaper Hanging',
    location: 'Knightsbridge SW1X',
    propertyType: 'Period Apartment',
    imageUrl: '/images/projects/wallpaper-interior.jpg',
    imageAlt: 'William Morris wallpaper hanging Knightsbridge period apartment interior',
    featured: false,
  },
  {
    id: 'lime-plaster-chelsea',
    title: 'Lime Plaster & Render Conservation',
    slug: 'lime-plaster-chelsea',
    description: 'Breathable lime plaster restoration for a listed Chelsea property, ensuring proper moisture management and structural preservation.',
    serviceType: 'Lime Plaster & Render',
    location: 'Chelsea SW10',
    propertyType: 'Listed Building',
    imageUrl: '/images/projects/lime-plaster.jpg',
    imageAlt: 'Lime plaster restoration Chelsea listed building conservation work',
    featured: false,
  },
  {
    id: 'exterior-south-kensington',
    title: 'Exterior Painting & Brickwork Cleaning',
    slug: 'exterior-south-kensington',
    description: 'Complete exterior decoration for a South Kensington terrace, including facade painting and gentle brick cleaning.',
    serviceType: 'Exterior Painting',
    location: 'South Kensington SW7',
    propertyType: 'Victorian Terrace',
    imageUrl: '/images/projects/exterior-painting.jpg',
    imageAlt: 'Exterior painting South Kensington Victorian terrace period property',
    featured: false,
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};

export const getFeaturedProjects = (): Project[] => {
  return projects.filter((project) => project.featured);
};

export const getProjectsByLocation = (location: string): Project[] => {
  return projects.filter((project) =>
    project.location.toLowerCase().includes(location.toLowerCase())
  );
};

export const getProjectsByService = (serviceType: string): Project[] => {
  return projects.filter((project) =>
    project.serviceType.toLowerCase().includes(serviceType.toLowerCase())
  );
};
