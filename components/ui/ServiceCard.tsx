import Link from 'next/link';
import { Service } from '@/lib/types';

interface ServiceCardProps {
  service: Service;
  variant?: 'default' | 'featured';
}

export default function ServiceCard({ service, variant = 'default' }: ServiceCardProps) {
  return (
    <Link href={`/${service.slug}`}>
      <div className={`group h-full bg-white rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border ${
        variant === 'featured'
          ? 'border-brass shadow-md'
          : 'border-warm-white shadow-sm'
      }`}>
        {/* Icon/Image placeholder */}
        <div className={`h-48 flex items-center justify-center transition-colors ${
          variant === 'featured'
            ? 'bg-gradient-to-br from-heritage-green to-heritage-green-dark'
            : 'bg-gradient-to-br from-heritage-green-light to-heritage-green'
        }`}>
          <div className="w-16 h-16 rounded-full bg-brass/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-serif text-xl font-semibold text-charcoal mb-3 group-hover:text-heritage-green transition-colors">
            {service.name}
          </h3>
          <p className="text-charcoal-light text-sm leading-relaxed mb-4">
            {service.shortDescription}
          </p>
          <div className="flex items-center text-heritage-green font-semibold text-sm group-hover:translate-x-2 transition-transform">
            Learn More
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
