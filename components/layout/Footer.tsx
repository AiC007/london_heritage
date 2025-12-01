import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config';
import { services } from '@/data/services';
import { locations } from '@/data/locations';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Chelsea Decorators', href: '/chelsea-decorators' },
    { name: 'About Us', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'News & Guides', href: '/news' },
    { name: 'Contact', href: '/contact' },
    { name: 'Get Free Quote', href: '/get-free-quote' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  return (
    <footer className="bg-heritage-green-dark text-cream">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4 text-brass">
              London Heritage Decorating
            </h3>
            <p className="text-cream/80 mb-4 text-sm leading-relaxed">
              Heritage painting and restoration specialists for period and listed properties in London. Over 20 years of experience in conservation work.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-start">
                <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-cream/80">
                  {SITE_CONFIG.contact.address.street}<br />
                  {SITE_CONFIG.contact.address.city}, {SITE_CONFIG.contact.address.postcode}
                </span>
              </p>
              <p>
                <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`} className="flex items-center hover:text-brass transition-colors">
                  <svg className="w-5 h-5 mr-2 flex-shrink-0 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {SITE_CONFIG.contact.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex items-center hover:text-brass transition-colors">
                  <svg className="w-5 h-5 mr-2 flex-shrink-0 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-brass">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {services.slice(0, 8).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/${service.slug}`}
                    className="text-cream/80 hover:text-brass transition-colors hover:translate-x-1 inline-block"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-brass">Service Areas</h3>
            <ul className="space-y-2 text-sm">
              {locations.map((location) => (
                <li key={location.id}>
                  <Link
                    href={location.id === 'chelsea' ? '/chelsea-decorators' : `/${location.slug}`}
                    className="text-cream/80 hover:text-brass transition-colors hover:translate-x-1 inline-block"
                  >
                    {location.name} {location.postcodes.join(' ')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-brass">Quick Links</h3>
            <ul className="space-y-2 text-sm mb-6">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 hover:text-brass transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Trust Badges */}
            <div className="pt-4 border-t border-cream/20">
              <h4 className="font-semibold mb-2 text-sm text-brass">Accreditations</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                {SITE_CONFIG.accreditations.map((badge, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-cream/10 rounded text-cream/80 border border-cream/20"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/60">
            <p>
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved. Company No. {SITE_CONFIG.business.registrationNumber}
            </p>
            <div className="flex gap-4">
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.social.houzz}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass transition-colors text-xs font-bold"
                aria-label="Houzz"
              >
                Houzz
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
