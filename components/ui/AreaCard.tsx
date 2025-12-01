import Link from 'next/link';
import { Location } from '@/lib/types';

interface AreaCardProps {
  location: Location;
}

export default function AreaCard({ location }: AreaCardProps) {
  const href = location.id === 'chelsea' ? '/chelsea-decorators' : `/${location.slug}`;

  return (
    <Link href={href}>
      <div className="group bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-warm-white h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-full bg-heritage-green/10 flex items-center justify-center group-hover:bg-heritage-green group-hover:scale-110 transition-all">
            <svg className="w-6 h-6 text-heritage-green group-hover:text-cream transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          {location.featured && (
            <span className="px-2 py-1 bg-brass/10 text-brass text-xs font-semibold rounded">
              Featured
            </span>
          )}
        </div>

        <h3 className="font-serif text-xl font-semibold text-charcoal mb-2 group-hover:text-heritage-green transition-colors">
          {location.name}
        </h3>

        <p className="text-brass text-sm font-medium mb-3">
          {location.postcodes.join(' · ')}
        </p>

        {location.description && (
          <p className="text-charcoal-light text-sm leading-relaxed mb-4">
            {location.description}
          </p>
        )}

        <div className="flex items-center text-heritage-green font-semibold text-sm group-hover:translate-x-2 transition-transform pt-4 border-t border-warm-white">
          View Services
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
