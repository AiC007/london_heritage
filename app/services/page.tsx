import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import ServiceCard from '@/components/ui/ServiceCard';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { services } from '@/data/services';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Heritage Decorating Services London | Period Property Specialists',
  description: 'Complete heritage decorating and restoration services for London period properties. Brick restoration, lime plaster, sash windows, wallpaper hanging & more.',
  keywords: [
    'heritage decorating services',
    'period property restoration',
    'London heritage painters',
    'conservation decorating',
  ],
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHeader
        subtitle="Our Heritage Services"
        title="Heritage Decorating & Restoration Services"
        description="Comprehensive heritage decorating services for period and listed properties across London. Traditional techniques, conservation-approved materials, and expert craftsmanship."
        background="warm"
      />

      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <p className="text-lg text-charcoal-light">
            London Heritage Decorating offers a complete range of specialist services for period properties,
            listed buildings, and conservation areas. All work is carried out using traditional techniques
            and conservation-approved materials, with full compliance with heritage regulations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} variant={service.featured ? 'featured' : 'default'} />
          ))}
        </div>

        <div className="text-center">
          <Button href="/get-free-quote" variant="primary" size="lg">
            Request Free Survey
          </Button>
        </div>
      </Section>

      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-charcoal mb-6 text-center">
            Why Choose Our Heritage Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-heritage-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Conservation Expertise</h3>
              <p className="text-charcoal-light">
                Extensive experience with listed buildings and conservation areas, including RBKC compliance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-heritage-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Traditional Techniques</h3>
              <p className="text-charcoal-light">
                Skilled in heritage methods including lime plaster, French polishing, and period-accurate decoration.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-heritage-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Premium Materials</h3>
              <p className="text-charcoal-light">
                Only the finest heritage materials from specialists like Farrow & Ball and Little Greene.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section padding="lg" background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Discuss Your Heritage Project
          </h2>
          <p className="text-xl text-cream/90 mb-8">
            Contact us for expert advice on your period property restoration or decoration project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/get-free-quote" variant="secondary" size="lg">
              Request Free Survey
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="!text-cream !border-cream hover:!bg-cream hover:!text-heritage-green">
              Contact Us
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
