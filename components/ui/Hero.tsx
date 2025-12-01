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
    <section
      className="relative isolate overflow-hidden rounded-b-[48px] border-b border-white/30 bg-[#14231d] py-20 md:py-28 lg:py-36 shadow-[inset_0_0_80px_rgba(0,0,0,0.25)]"
      style={
        backgroundImage
          ? {
              backgroundImage: `linear-gradient(135deg, rgba(20, 35, 29, 0.95), rgba(33, 65, 51, 0.92)), url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <div className="absolute inset-0 bg-gradient-to-br from-heritage-green-dark via-[#2c4b3d] to-[#0e1814] opacity-90"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_55%)] opacity-60"></div>
      <div className="absolute inset-y-0 left-1/2 w-[120%] -translate-x-1/2 bg-[linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[length:140px_1px] opacity-20"></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] items-center">
          <div className="max-w-3xl">
            {subtitle && (
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brass">
                {subtitle}
              </p>
            )}

            <h1 className="mt-6 font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight text-balance">
              {title}
            </h1>

            <p className="mt-6 text-cream/85 text-lg md:text-xl leading-relaxed">
              {description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              {primaryCTA && (
                <Button href={primaryCTA.href} variant="secondary" size="lg">
                  {primaryCTA.text}
                </Button>
              )}
              {secondaryCTA && (
                <Button
                  href={secondaryCTA.href}
                  variant="outline"
                  size="lg"
                  className="!border-white/60 !text-cream hover:!text-heritage-green hover:!bg-cream/90"
                >
                  {secondaryCTA.text}
                </Button>
              )}
            </div>

            {badges && badges.length > 0 && (
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {badges.map((badge, index) => (
                  <div key={index} className="rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-cream/80 flex items-center gap-2">
                    <span className="text-brass text-lg">✹</span>
                    <span className="font-medium">{badge}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="soft-card relative overflow-hidden bg-white/95 px-8 py-10 text-charcoal">
            <div className="absolute inset-0 bg-gradient-to-br from-white to-warm-white opacity-90"></div>
            <div className="relative z-10 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-slate mb-2">Conservation First</p>
                <p className="font-serif text-2xl font-semibold text-charcoal">Tailored heritage surveys & restoration roadmaps</p>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <span className="text-heritage-green font-semibold">01</span>
                  <p>On-site assessment of materials, substrates & period detailing</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-heritage-green font-semibold">02</span>
                  <p>Specification of conservation-approved finishes & colour studies</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-heritage-green font-semibold">03</span>
                  <p>Transparent scheduling with listed-building compliant methodology</p>
                </div>
              </div>
              {primaryCTA && (
                <Button href={primaryCTA.href} size="md" variant="primary" className="w-full">
                  Book A Survey
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
