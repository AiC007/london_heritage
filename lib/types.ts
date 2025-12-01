// Type definitions for London Heritage Decorating

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  icon?: string;
  featured?: boolean;
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  postcodes: string[];
  description?: string;
  featured?: boolean;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  serviceType: string;
  location: string;
  propertyType: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  category: string;
  publishedDate: string;
  imageUrl: string;
  imageAlt: string;
  author?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  serviceType?: string;
  date?: string;
}

export interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}
