import { SITE_CONFIG } from './config';
import { BreadcrumbItem } from './types';

// Organization Schema
export const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_CONFIG.url}/#organization`,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/images/logo.png`,
  image: `${SITE_CONFIG.url}${SITE_CONFIG.defaultOGImage}`,
  description: SITE_CONFIG.description,
  telephone: SITE_CONFIG.contact.phone,
  email: SITE_CONFIG.contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE_CONFIG.contact.address.street,
    addressLocality: SITE_CONFIG.contact.address.city,
    addressRegion: SITE_CONFIG.contact.address.region,
    postalCode: SITE_CONFIG.contact.address.postcode,
    addressCountry: SITE_CONFIG.contact.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '51.4875',
    longitude: '-0.1687',
  },
  areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
    '@type': 'Place',
    name: area,
  })),
  sameAs: Object.values(SITE_CONFIG.social),
  priceRange: '£££',
  foundingDate: SITE_CONFIG.business.founded,
});

// Local Business Schema
export const localBusinessSchema = (location?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_CONFIG.url}${location ? `/${location}` : ''}/#localbusiness`,
  name: `${SITE_CONFIG.name}${location ? ` - ${location}` : ''}`,
  url: `${SITE_CONFIG.url}${location ? `/${location}` : ''}`,
  image: `${SITE_CONFIG.url}${SITE_CONFIG.defaultOGImage}`,
  telephone: SITE_CONFIG.contact.phone,
  email: SITE_CONFIG.contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE_CONFIG.contact.address.street,
    addressLocality: SITE_CONFIG.contact.address.city,
    addressRegion: SITE_CONFIG.contact.address.region,
    postalCode: SITE_CONFIG.contact.address.postcode,
    addressCountry: SITE_CONFIG.contact.address.country,
  },
  priceRange: '£££',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '127',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '14:00',
    },
  ],
});

// Service Schema
export const serviceSchema = (serviceName: string, serviceDescription: string, serviceUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: serviceName,
  provider: {
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
  description: serviceDescription,
  url: serviceUrl,
  areaServed: {
    '@type': 'City',
    name: 'London',
  },
});

// Breadcrumb Schema
export const breadcrumbSchema = (items: BreadcrumbItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SITE_CONFIG.url}${item.url}`,
  })),
});

// Article Schema (for blog posts)
export const articleSchema = (
  title: string,
  description: string,
  url: string,
  imageUrl: string,
  publishedDate: string,
  modifiedDate?: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description: description,
  image: `${SITE_CONFIG.url}${imageUrl}`,
  url: `${SITE_CONFIG.url}${url}`,
  datePublished: publishedDate,
  dateModified: modifiedDate || publishedDate,
  author: {
    '@type': 'Organization',
    name: SITE_CONFIG.name,
  },
  publisher: {
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.url}/images/logo.png`,
    },
  },
});
