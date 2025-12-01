import Link from 'next/link';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold tracking-wide uppercase rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 gap-2';

  const variantStyles = {
    primary: 'bg-heritage-green text-cream hover:bg-heritage-green-light shadow-lg shadow-heritage-green/30 focus-visible:ring-heritage-green',
    secondary: 'bg-gradient-to-r from-gold to-brass text-charcoal hover:brightness-110 shadow-lg shadow-gold/25 focus-visible:ring-brass',
    outline: 'border border-heritage-green text-heritage-green hover:bg-heritage-green hover:text-cream bg-cream/60 focus-visible:ring-heritage-green',
  };

  const sizeStyles = {
    sm: 'px-5 py-2 text-xs',
    md: 'px-7 py-3 text-sm',
    lg: 'px-9 py-4 text-base',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  );
}
