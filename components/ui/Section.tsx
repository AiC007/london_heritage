import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'default' | 'warm' | 'dark' | 'accent';
  padding?: 'sm' | 'md' | 'lg';
  container?: boolean;
}

export default function Section({
  children,
  className = '',
  background = 'default',
  padding = 'lg',
  container = true,
}: SectionProps) {
  const backgroundStyles = {
    default: 'bg-transparent border-y border-white/40',
    warm: 'bg-warm-white/70 border-y border-parchment/60',
    dark: 'bg-heritage-green-dark text-cream border-y border-black/20',
    accent: 'bg-off-white/80 border-y border-white/30',
  };

  const paddingStyles = {
    sm: 'py-8 md:py-10',
    md: 'py-12 md:py-16',
    lg: 'py-16 md:py-24',
  };

  const overlayStyles = {
    default: 'from-white/90 via-warm-white/70 to-transparent',
    warm: 'from-cream/80 via-warm-white/80 to-parchment/40',
    dark: 'from-heritage-green/40 via-heritage-green-dark/80 to-[#101c18]',
    accent: 'from-off-white/90 via-white/70 to-parchment/40',
  };

  return (
    <section className={`relative isolate overflow-hidden ${backgroundStyles[background]} ${paddingStyles[padding]} ${className}`}>
      <div className={`absolute inset-0 pointer-events-none bg-gradient-to-br ${overlayStyles[background]} opacity-80`}></div>
      <div className="absolute inset-y-0 left-1/2 w-[140%] -translate-x-1/2 bg-[radial-gradient(circle_at_top,rgba(47,74,60,0.08),transparent_55%)] opacity-80"></div>
      {container ? (
        <div className="relative z-10 container mx-auto px-4 max-w-6xl">
          {children}
        </div>
      ) : (
        <div className="relative z-10">
          {children}
        </div>
      )}
    </section>
  );
}
