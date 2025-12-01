import Link from 'next/link';
import { Service } from '@/lib/types';

interface ServiceCardProps {
  service: Service;
  variant?: 'default' | 'featured';
}

export default function ServiceCard({ service, variant = 'default' }: ServiceCardProps) {
  return (
    <Link href={`/${service.slug}`}>
      <article
        className={`group relative h-full rounded-3xl border backdrop-blur bg-white/85 overflow-hidden transition-all duration-500 ${
          variant === 'featured'
            ? 'border-brass/60 shadow-2xl shadow-brass/20'
            : 'border-white/70 shadow-lg shadow-black/5'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-parchment/40 opacity-90"></div>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-heritage-green/5 to-transparent"></div>
        <div className="relative z-10 flex flex-col h-full p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-parchment px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate">
              {variant === 'featured' ? 'Signature' : 'Specialist'}
            </div>
            <div className="h-10 w-10 rounded-full bg-heritage-green/10 flex items-center justify-center text-heritage-green">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>

          <h3 className="font-serif text-2xl font-semibold text-charcoal group-hover:text-heritage-green transition-colors mb-3">
            {service.name}
          </h3>
          <p className="text-charcoal-light text-sm leading-relaxed flex-grow">
            {service.shortDescription}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-white/60 pt-4 text-sm font-semibold text-heritage-green">
            <span>Explore service</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-heritage-green/30 group-hover:translate-x-1 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
