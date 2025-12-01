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
      ? 'bg-warm-white'
      : 'bg-off-white';

  return (
    <div
      className={`${backgroundClass} py-12 md:py-16`}
      style={
        background === 'image' && imageUrl
          ? { backgroundImage: `url(${imageUrl})` }
          : undefined
      }
    >
      {background === 'image' && (
        <div className="absolute inset-0 bg-heritage-green/80"></div>
      )}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {subtitle && (
            <p className={`text-sm uppercase tracking-wider font-semibold mb-3 ${background === 'image' ? 'text-brass' : 'text-heritage-green'}`}>
              {subtitle}
            </p>
          )}
          <h1 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${background === 'image' ? 'text-cream' : 'text-charcoal'}`}>
            {title}
          </h1>
          {description && (
            <div className={`text-lg md:text-xl leading-relaxed ${background === 'image' ? 'text-cream/90' : 'text-charcoal-light'}`}>
              {description}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
