import Button from './Button';

interface HeroProps {
  title: string;
  subtitle?: string;
  description: string;
  primaryCTA?: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
  backgroundImage?: string;
  badges?: string[];
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryCTA,
  secondaryCTA,
  backgroundImage,
  badges,
}: HeroProps) {
  return (
    <div
      className="relative py-20 md:py-28 lg:py-36 overflow-hidden"
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      {/* Overlay */}
      <div className={`absolute inset-0 ${backgroundImage ? 'bg-heritage-green/85' : 'bg-gradient-to-br from-heritage-green via-heritage-green-dark to-heritage-green'}`}></div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#grid)" className="text-brass" />
        </svg>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {subtitle && (
            <p className="text-brass font-semibold uppercase tracking-wider text-sm md:text-base mb-4">
              {subtitle}
            </p>
          )}

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 leading-tight">
            {title}
          </h1>

          <p className="text-cream/90 text-lg md:text-xl leading-relaxed mb-8">
            {description}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {primaryCTA && (
              <Button href={primaryCTA.href} variant="secondary" size="lg">
                {primaryCTA.text}
              </Button>
            )}
            {secondaryCTA && (
              <Button href={secondaryCTA.href} variant="outline" size="lg" className="!text-cream !border-cream hover:!bg-cream hover:!text-heritage-green">
                {secondaryCTA.text}
              </Button>
            )}
          </div>

          {/* Trust Badges */}
          {badges && badges.length > 0 && (
            <div className="flex flex-wrap gap-6 items-center">
              {badges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-cream/80">
                  <svg className="w-5 h-5 text-brass" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm font-medium">{badge}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
