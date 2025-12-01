import { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import ServiceCard from '@/components/ui/ServiceCard';
import ProjectCard from '@/components/ui/ProjectCard';
import TestimonialCard from '@/components/ui/TestimonialCard';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { services } from '@/data/services';
import { getProjectsByLocation } from '@/data/projects';
import { getTestimonialsByService } from '@/data/testimonials';
import { chelseaAreas } from '@/data/locations';
import { breadcrumbSchema, localBusinessSchema, serviceSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Heritage Decorators Chelsea SW3 SW10 | London Heritage Decorating',
  description: 'Heritage painters & decorators in Chelsea SW3 SW10. Period property specialists serving Kings Road, Cheyne Walk & Belgravia. Free consultation.',
  keywords: [
    'Chelsea decorators',
    'SW3 decorators',
    'SW10 painters',
    'Chelsea heritage painting',
    'period property Chelsea',
    'listed building decorators Chelsea',
    'Cheyne Walk decorators',
    'Kings Road painters',
  ],
  alternates: {
    canonical: '/chelsea-decorators',
  },
};

export default function ChelseaDecoratorsPage() {
  const chelseaProjects = getProjectsByLocation('Chelsea');
  const chelseaTestimonials = [
    ...getTestimonialsByService('Heritage Painting'),
    ...getTestimonialsByService('Brick Restoration'),
  ].slice(0, 3);

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Chelsea Decorators', url: '/chelsea-decorators' },
  ];

  const chelseaServices = [
    { service: services.find(s => s.id === 'brick-restoration')!, chelseaSlug: '/chelsea/brick-restoration' },
    { service: services.find(s => s.id === 'wood-restoration')!, chelseaSlug: '/chelsea/wood-restoration' },
    { service: services.find(s => s.id === 'lime-plaster')!, chelseaSlug: '/chelsea/lime-plaster' },
    { service: services.find(s => s.id === 'sash-windows')!, chelseaSlug: '/chelsea/sash-window-restoration' },
    { service: services.find(s => s.id === 'wallpaper')!, chelseaSlug: '/chelsea/wallpaper-hanging' },
    { service: services.find(s => s.id === 'exterior-painting')!, chelseaSlug: '/chelsea/exterior-painting' },
    { service: services.find(s => s.id === 'painting-restoration')!, chelseaSlug: '/chelsea/heritage-painting' },
    { service: services.find(s => s.id === 'drone-pressure-washing')!, chelseaSlug: '/chelsea/drone-pressure-washing' },
  ];

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema('chelsea-decorators'),
          serviceSchema(
            'Heritage Decorating Services Chelsea',
            'Specialist heritage painting and restoration for period properties in Chelsea SW3 SW10',
            `${SITE_CONFIG.url}/chelsea-decorators`
          ),
          breadcrumbSchema(breadcrumbs),
        ]}
      />

      <PageHeader
        subtitle="Chelsea SW3 SW10"
        title="Heritage Painters & Decorators in Chelsea SW3 SW10"
        description="London's premier heritage decorating specialists for Chelsea period properties. Expert restoration for Victorian and Georgian townhouses, listed buildings, and conservation areas. Serving Kings Road, Cheyne Walk, Sloane Square, and surrounding areas."
        background="warm"
      />

      {/* Introduction */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Period Property Specialists Serving Chelsea & Belgravia
          </h2>
          <div className="prose prose-lg max-w-none text-charcoal-light space-y-4">
            <p>
              Based in the heart of Chelsea, London Heritage Decorating has established itself as the go-to specialist
              for heritage painting and restoration in SW3 and SW10. We understand the unique character of Chelsea's
              period properties – from grand Victorian townhouses along Cheyne Walk to elegant Georgian terraces near
              Sloane Square.
            </p>
            <p>
              Our extensive experience with RBKC (Royal Borough of Kensington & Chelsea) conservation requirements
              ensures seamless project delivery for listed buildings and properties in conservation areas. We work
              closely with conservation officers, architects, and homeowners to preserve architectural heritage while
              meeting modern living standards.
            </p>
            <p>
              Whether you're restoring a Grade II listed building, renovating a period apartment in Chelsea Harbour,
              or maintaining a historic property in Cadogan Square, our team delivers exceptional craftsmanship
              combined with deep knowledge of traditional materials and techniques.
            </p>
          </div>
        </div>
      </Section>

      {/* Our Chelsea Services */}
      <Section padding="lg" background="warm">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Our Heritage Decorating Services in Chelsea
          </h2>
          <p className="text-lg text-charcoal-light max-w-3xl mx-auto">
            Comprehensive heritage decorating and restoration services tailored to Chelsea's distinctive period properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {chelseaServices.map(({ service, chelseaSlug }) => (
            <Link key={service.id} href={chelseaSlug}>
              <ServiceCard service={service} variant="featured" />
            </Link>
          ))}
        </div>
      </Section>

      {/* Chelsea Areas We Serve */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Chelsea Areas We Serve
          </h2>
          <p className="text-lg text-charcoal-light mb-8">
            We provide expert heritage decorating services throughout Chelsea and surrounding areas:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {chelseaAreas.map((area, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-3 bg-warm-white rounded-lg border border-heritage-green/10"
              >
                <svg className="w-5 h-5 text-heritage-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-charcoal font-medium">{area}</span>
              </div>
            ))}
          </div>

          <div className="bg-heritage-green/5 border border-heritage-green/20 rounded-xl p-6">
            <p className="text-charcoal-light">
              <strong className="text-heritage-green">Postcodes we cover:</strong> SW3, SW10, and adjacent areas including parts of SW1X (Belgravia), SW7 (South Kensington), and SW1W.
            </p>
          </div>
        </div>
      </Section>

      {/* Chelsea Property Types */}
      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Chelsea Property Types We Specialise In
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Victorian Townhouses</h3>
              <p className="text-charcoal-light">
                Grand Victorian properties with ornate plasterwork, high ceilings, and period features requiring specialist restoration techniques.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Georgian Terraces</h3>
              <p className="text-charcoal-light">
                Elegant Georgian buildings with sash windows, lime plaster walls, and delicate architectural details demanding conservation-sensitive approaches.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Period Mansion Blocks</h3>
              <p className="text-charcoal-light">
                Late Victorian and Edwardian apartment buildings with shared facades, requiring coordinated restoration and decoration projects.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Chelsea Mews Houses</h3>
              <p className="text-charcoal-light">
                Converted coach houses and stables with unique character, blending period features with contemporary living spaces.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Listed & Conservation Properties</h3>
              <p className="text-charcoal-light">
                Grade I, II*, and II listed buildings requiring specialist knowledge of heritage regulations and approved conservation techniques.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Garden Squares Properties</h3>
              <p className="text-charcoal-light">
                Premium properties overlooking Chelsea's private garden squares, with strict aesthetic and conservation requirements.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* RBKC Conservation Compliance */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            RBKC Conservation Area Compliance
          </h2>
          <p className="text-lg text-charcoal-light mb-6">
            Much of Chelsea falls within conservation areas designated by the Royal Borough of Kensington & Chelsea.
            We have extensive experience navigating RBKC planning and conservation requirements:
          </p>

          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-brass/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-brass" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-1">Conservation-Approved Materials</h3>
                <p className="text-charcoal-light text-sm">
                  We use only breathable, traditional materials approved for conservation work – lime plaster,
                  mineral paints, and traditional putty for glazing.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-brass/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-brass" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-1">Liaison with Conservation Officers</h3>
                <p className="text-charcoal-light text-sm">
                  Our team regularly works with RBKC conservation officers, ensuring all work meets heritage standards
                  and planning conditions.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-brass/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-brass" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-1">Documentation & Method Statements</h3>
                <p className="text-charcoal-light text-sm">
                  We provide detailed method statements and photographic documentation for listed building consent applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Chelsea Projects */}
      {chelseaProjects.length > 0 && (
        <Section padding="lg" background="warm">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
              Chelsea Case Studies & Portfolio
            </h2>
            <p className="text-lg text-charcoal-light max-w-3xl mx-auto">
              Recent heritage restoration projects we've completed for Chelsea homeowners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {chelseaProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button href="/gallery" variant="outline" size="lg">
              View Full Gallery
            </Button>
          </div>
        </Section>
      )}

      {/* Testimonials */}
      {chelseaTestimonials.length > 0 && (
        <Section padding="lg" background="default">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
              What Chelsea Homeowners Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {chelseaTestimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </Section>
      )}

      {/* CTA */}
      <Section padding="lg" background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Free Consultation for Chelsea Homeowners
          </h2>
          <p className="text-xl text-cream/90 mb-8">
            Contact London Heritage Decorating today for expert advice on your Chelsea property restoration project.
            We offer free site surveys and detailed quotations for all heritage work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/get-free-quote" variant="secondary" size="lg">
              Request Free Survey
            </Button>
            <Button
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`}
              variant="outline"
              size="lg"
              className="!text-cream !border-cream hover:!bg-cream hover:!text-heritage-green"
            >
              Call {SITE_CONFIG.contact.phone}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
