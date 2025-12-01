import { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';

interface SeoHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export function generateMetadata({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  noIndex = false,
  keywords = [],
}: SeoHeadProps): Metadata {
  const fullTitle = title.includes(SITE_CONFIG.name) ? title : `${title} | ${SITE_CONFIG.name}`;
  const imageUrl = ogImage || SITE_CONFIG.defaultOGImage;
  const fullImageUrl = imageUrl.startsWith('http') ? imageUrl : `${SITE_CONFIG.url}${imageUrl}`;
  const canonicalUrl = canonical ? `${SITE_CONFIG.url}${canonical}` : undefined;

  // Default keywords for all pages
  const defaultKeywords = [
    'heritage decorating',
    'period property',
    'London',
    'conservation',
    'listed building',
  ];

  const allKeywords = [...new Set([...defaultKeywords, ...keywords])];

  return {
    title: fullTitle,
    description,
    keywords: allKeywords,
    robots: noIndex ? 'noindex, nofollow' : 'index, follow',
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_GB',
      type: ogType as any,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [fullImageUrl],
    },
    verification: {
      google: 'your-google-verification-code',
    },
  };
}
