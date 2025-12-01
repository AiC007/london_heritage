import { Metadata } from 'next';
import Link from 'next/link';
import Hero from '@/components/ui/Hero';
import Section from '@/components/ui/Section';
import ServiceCard from '@/components/ui/ServiceCard';
import ProjectCard from '@/components/ui/ProjectCard';
import TestimonialCard from '@/components/ui/TestimonialCard';
import AreaCard from '@/components/ui/AreaCard';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { services } from '@/data/services';
import { getFeaturedProjects } from '@/data/projects';
import { testimonials } from '@/data/testimonials';
import { getFeaturedLocations } from '@/data/locations';
import { breadcrumbSchema, localBusinessSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Heritage Painters & Decorators London | London Heritage Decorating',
  description: 'Heritage painting & restoration specialists in London. 20+ years\' experience with period properties, listed buildings & conservation work. Free survey.',
  keywords: [
    'heritage painters London',
    'period property decorators',
    'Chelsea decorators',
    'listed building restoration',
    'Victorian property painting',
    'Georgian restoration London',
    'conservation decorators',
  ],
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  const featuredProjects = getFeaturedProjects();
  const featuredLocations = getFeaturedLocations();

  const breadcrumbs = [
    { name: 'Home', url: '/' },
  ];

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema(breadcrumbs),
        ]}
      />

      {/* Hero Section */}
      <Hero
        subtitle="Est. 2003 • Conservation Specialists"
        title="Heritage Painting & Restoration Specialists in London"
        description="Expert decorators for period and listed properties. Over 20 years' experience in conservation work, traditional techniques, and authentic materials for Victorian, Georgian, and Edwardian buildings across London."
        primaryCTA={{
          text: 'Request Free Heritage Survey',
          href: '/get-free-quote',
        }}
        secondaryCTA={{
          text: 'View Our Work',
          href: '/gallery',
        }}
        badges={[
          '20+ Years Experience',
          'Checkatrade Approved',
          'Fully Insured',
          'DBS Checked',
        ]}
      />

      {/* Introduction */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Expert Decorators for Period & Listed Properties
          </h2>
          <p className="text-lg text-charcoal-light leading-relaxed mb-6">
            London Heritage Decorating specialises in the restoration and decoration of period properties throughout London.
            With over two decades of experience, we understand the unique requirements of Victorian, Georgian, and Edwardian
            buildings, working sensitively with conservation officers and heritage regulations.
          </p>
          <p className="text-lg text-charcoal-light leading-relaxed">
            From our base in Chelsea, we serve property owners across London's most prestigious areas, delivering
            exceptional craftsmanship that respects architectural heritage while meeting modern standards.
          </p>
        </div>
      </Section>

      {/* Heritage Services */}
      <Section padding="lg" background="warm">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Our Heritage Restoration Services
          </h2>
          <p className="text-lg text-charcoal-light max-w-3xl mx-auto">
            Specialist decorating and restoration services for period properties, using traditional techniques
            and conservation-approved materials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} variant={service.featured ? 'featured' : 'default'} />
          ))}
        </div>

        <div className="text-center">
          <Button href="/services" variant="outline" size="lg">
            View All Services
          </Button>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section padding="lg" background="default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
              Why Choose London Heritage Decorating
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-heritage-green/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    Conservation Expertise
                  </h3>
                  <p className="text-charcoal-light">
                    Extensive experience working with listed buildings and conservation areas, including RBKC compliance and heritage regulations.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-heritage-green/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    Traditional Techniques
                  </h3>
                  <p className="text-charcoal-light">
                    Skilled in heritage methods including lime plaster, French polishing, and period-accurate paint application.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-heritage-green/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    Fully Insured & Vetted
                  </h3>
                  <p className="text-charcoal-light">
                    Comprehensive public liability insurance, DBS-checked team members, and Checkatrade approved with excellent reviews.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-heritage-green/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    Premium Finish Guarantee
                  </h3>
                  <p className="text-charcoal-light">
                    We guarantee exceptional results using only the finest materials from heritage specialists like Farrow & Ball and Little Greene.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-heritage-green rounded-2xl p-8 text-cream">
            <h3 className="font-serif text-2xl font-bold mb-6">
              Get Your Free Heritage Survey
            </h3>
            <p className="text-cream/90 mb-6">
              We offer complimentary site surveys for all heritage and period properties. Our specialists will assess
              your project requirements and provide expert recommendations.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brass flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>No obligation consultation</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brass flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Detailed written quotation</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brass flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Heritage compliance advice</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brass flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Material & color recommendations</span>
              </li>
            </ul>
            <Button href="/get-free-quote" variant="secondary" size="lg" className="w-full">
              Request Free Survey
            </Button>
          </div>
        </div>
      </Section>

      {/* Service Areas - Chelsea Focus */}
      <Section padding="lg" background="warm">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Areas We Serve: Chelsea, Belgravia, Kensington & Beyond
          </h2>
          <p className="text-lg text-charcoal-light max-w-3xl mx-auto">
            Based in Chelsea, we specialise in serving London's most prestigious heritage areas, with deep knowledge
            of local conservation requirements and period property types.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredLocations.map((location) => (
            <AreaCard key={location.id} location={location} />
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-charcoal-light mb-4">
            Also serving: Mayfair, Notting Hill, Westminster, and surrounding areas.
          </p>
          <Button href="/chelsea-decorators" variant="primary" size="lg">
            Discover Our Chelsea Services
          </Button>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section padding="lg" background="default">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-charcoal-light max-w-3xl mx-auto">
            Recent heritage restoration and decoration projects across London's period properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/gallery" variant="outline" size="lg">
            View Full Portfolio
          </Button>
        </div>
      </Section>

      {/* Testimonials */}
      <Section padding="lg" background="warm">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-charcoal-light max-w-3xl mx-auto">
            Trusted by homeowners across Chelsea, Belgravia, Kensington, and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-slate">
            Rated 5.0 stars on Checkatrade with over 127 reviews
          </p>
        </div>
      </Section>

      {/* Final CTA */}
      <Section padding="lg" background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Period Property?
          </h2>
          <p className="text-xl text-cream/90 mb-8">
            Contact us today for a free, no-obligation heritage survey and discover how we can restore
            and enhance your property's unique character.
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
