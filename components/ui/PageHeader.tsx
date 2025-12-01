import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  description?: string | ReactNode;
  background?: 'default' | 'warm' | 'image';
  imageUrl?: string;
}

export default function PageHeader({
  title,
  subtitle,
  description,
  background = 'warm',
  imageUrl,
}: PageHeaderProps) {
  const backgroundClass =
    background === 'image' && imageUrl
      ? 'bg-cover bg-center relative'
      : background === 'warm'
      ? 'bg-gradient-to-br from-warm-white/90 via-cream to-parchment/40'
      : 'bg-off-white/80';

  return (
    <div
      className={`${backgroundClass} relative isolate overflow-hidden rounded-b-[36px] border-b border-white/60 py-14 md:py-20`}
      style={
        background === 'image' && imageUrl
          ? { backgroundImage: `url(${imageUrl})` }
          : undefined
      }
    >
      {background === 'image' && (
        <div className="absolute inset-0 bg-heritage-green/80"></div>
      )}

      <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.4),_transparent_55%)] opacity-60"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl space-y-4">
          {subtitle && (
            <p
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] ${
                background === 'image' ? 'border-white/40 text-brass' : 'border-parchment text-slate'
              }`}
            >
              {subtitle}
            </p>
          )}
          <h1
            className={`font-serif text-4xl md:text-5xl font-bold leading-tight ${
              background === 'image' ? 'text-cream' : 'text-charcoal'
            }`}
          >
            {title}
          </h1>
          {description && (
            <div
              className={`text-lg md:text-xl leading-relaxed ${
                background === 'image' ? 'text-cream/85' : 'text-charcoal-light'
              }`}
            >
              {description}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
