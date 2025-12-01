import Link from 'next/link';
import { Location } from '@/lib/types';

interface AreaCardProps {
  location: Location;
}

export default function AreaCard({ location }: AreaCardProps) {
  const href = location.id === 'chelsea' ? '/chelsea-decorators' : `/${location.slug}`;

  return (
    <Link href={href}>
      <article className="group relative h-full rounded-3xl border border-white/60 bg-white/85 p-7 shadow-lg shadow-black/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white via-cream to-parchment/50 opacity-70"></div>
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-start justify-between mb-5">
            <div className="h-12 w-12 rounded-2xl bg-heritage-green/10 flex items-center justify-center text-heritage-green group-hover:bg-heritage-green group-hover:text-cream transition-all duration-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 11a3 3 0 110-6 3 3 0 010 6zm0 0c-4.418 0-8 2.015-8 4.5S7.582 20 12 20s8-2.015 8-4.5S16.418 11 12 11z" />
              </svg>
            </div>
            {location.featured && (
              <span className="rounded-full border border-brass/50 bg-brass/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                Featured
              </span>
            )}
          </div>

          <h3 className="font-serif text-2xl font-semibold text-charcoal group-hover:text-heritage-green transition-colors">
            {location.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-brass">
            {location.postcodes.join(' · ')}
          </p>

          {location.description && (
            <p className="mt-4 flex-grow text-sm text-charcoal-light leading-relaxed">
              {location.description}
            </p>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-white/60 pt-4 text-sm font-semibold text-heritage-green">
            <span>View services</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-heritage-green/40 group-hover:bg-heritage-green group-hover:text-cream transition-all">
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
