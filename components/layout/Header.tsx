'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { SITE_CONFIG } from '@/lib/config';
import Button from '@/components/ui/Button';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Chelsea', href: '/chelsea-decorators' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About', href: '/about' },
    { name: 'News', href: '/news' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream/90 shadow-xl shadow-black/5 backdrop-blur-xl border-b border-white/70'
          : 'bg-cream/80 border-b border-white/40'
      }`}
    >
      {/* Top bar with contact info */}
      <div className="hidden md:block bg-gradient-to-r from-heritage-green-dark to-heritage-green text-cream">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-2 text-xs tracking-wide uppercase">
            <div className="flex items-center gap-6">
              <a
                href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-cream/15 text-gold">
                  ✦
                </span>
                {SITE_CONFIG.contact.phone}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="hidden lg:flex items-center gap-2 hover:text-gold transition-colors"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-cream/15 text-gold">
                  ✉
                </span>
                {SITE_CONFIG.contact.email}
              </a>
            </div>
            <p className="text-cream/80">Heritage Specialists • 20+ Years • Fully Insured</p>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-2xl md:text-3xl font-semibold tracking-tight text-heritage-green">
              London Heritage
            </span>
            <span className="text-xs uppercase tracking-[0.4em] text-slate">
              Decorating
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 shadow-lg shadow-black/5 border border-white/70">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-charcoal/80 hover:text-heritage-green transition-colors rounded-full hover:bg-warm-white/80"
              >
                {item.name}
              </Link>
            ))}
            <Button href="/get-free-quote" size="sm" variant="primary" className="!rounded-full !px-5 !py-2">
              Free Quote
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-heritage-green hover:bg-white/60 rounded-full transition-colors border border-white/70"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-white/60 bg-cream/95 backdrop-blur-lg shadow-xl shadow-black/10">
          <div className="container mx-auto px-4 py-6 space-y-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-full border border-white/70 px-4 py-3 text-sm font-medium text-heritage-green hover:bg-white/80 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Button
              href="/get-free-quote"
              className="w-full !rounded-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Free Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
