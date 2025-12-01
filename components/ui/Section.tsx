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
    default: 'bg-cream',
    warm: 'bg-warm-white',
    dark: 'bg-heritage-green text-cream',
    accent: 'bg-off-white',
  };

  const paddingStyles = {
    sm: 'py-8',
    md: 'py-12 md:py-16',
    lg: 'py-16 md:py-24',
  };

  return (
    <section className={`${backgroundStyles[background]} ${paddingStyles[padding]} ${className}`}>
      {container ? (
        <div className="container mx-auto px-4">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
