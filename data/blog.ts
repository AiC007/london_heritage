import { BlogPost } from '@/lib/types';

export const blogPosts: BlogPost[] = [
  {
    id: 'sash-window-restoration-guide',
    title: 'The Complete Guide to Sash Window Restoration in Chelsea',
    slug: 'sash-window-restoration-guide-chelsea',
    excerpt: 'Everything you need to know about restoring period sash windows in Chelsea, from RBKC regulations to choosing the right restoration approach.',
    category: 'Restoration Guides',
    publishedDate: '2024-11-20',
    imageUrl: '/images/blog/sash-windows-guide.jpg',
    imageAlt: 'Victorian sash window restoration Chelsea period property guide',
    author: 'London Heritage Decorating',
  },
  {
    id: 'rbkc-conservation-areas',
    title: 'Understanding RBKC Conservation Area Regulations',
    slug: 'rbkc-conservation-area-regulations',
    excerpt: 'A comprehensive guide to Royal Borough of Kensington & Chelsea conservation area rules for property owners in Chelsea, Kensington, and surrounding areas.',
    category: 'Regulations',
    publishedDate: '2024-11-10',
    imageUrl: '/images/blog/rbkc-conservation.jpg',
    imageAlt: 'RBKC conservation area regulations Chelsea Kensington heritage properties',
    author: 'London Heritage Decorating',
  },
  {
    id: 'lime-plaster-benefits',
    title: 'Why Lime Plaster is Essential for Period Properties',
    slug: 'lime-plaster-benefits-period-properties',
    excerpt: 'Discover why breathable lime plaster is crucial for maintaining the structural integrity and health of Victorian and Georgian buildings.',
    category: 'Materials & Techniques',
    publishedDate: '2024-10-28',
    imageUrl: '/images/blog/lime-plaster.jpg',
    imageAlt: 'Lime plaster application period property heritage building conservation',
    author: 'London Heritage Decorating',
  },
  {
    id: 'victorian-paint-colours',
    title: 'Authentic Victorian Paint Colours for Chelsea Homes',
    slug: 'victorian-paint-colours-chelsea',
    excerpt: 'Period-accurate paint colours and finishes for Victorian properties in Chelsea, based on historical research and conservation best practices.',
    category: 'Design & Heritage',
    publishedDate: '2024-10-15',
    imageUrl: '/images/blog/victorian-colours.jpg',
    imageAlt: 'Victorian paint colours Chelsea period property authentic heritage decoration',
    author: 'London Heritage Decorating',
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find((post) => post.slug === slug);
};

export const getPostsByCategory = (category: string): BlogPost[] => {
  return blogPosts.filter((post) => post.category === category);
};

export const getRecentPosts = (limit: number = 3): BlogPost[] => {
  return blogPosts
    .sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
    .slice(0, limit);
};
