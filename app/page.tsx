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

  const differentiators = [
    {
      title: 'Conservation expertise',
      description: 'Listed-building compliant methodology with RBKC, Westminster and English Heritage liaison as standard.',
    },
    {
      title: 'Traditional techniques',
      description: 'Lime plaster, stone repairs, French polishing and hand-blocked wallpapers applied by master craft teams.',
    },
    {
      title: 'Insured & accredited',
      description: 'DBS-checked site teams, £10m public liability insurance and Checkatrade-reviewed project logs.',
    },
    {
      title: 'Premium finish guarantee',
      description: 'Farrow & Ball, Little Greene and Keim mineral systems specified with samples, swatches and mock-ups.',
    },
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
      <Section padding="lg" background="default" className="border-none">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-parchment px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate">
              Chelsea • Est. 2003
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal text-balance">
            Expert decorators safeguarding London&rsquo;s period and listed properties
          </h2>
          <p className="text-lg text-charcoal-light leading-relaxed">
            London Heritage Decorating specialises in the restoration of Victorian, Georgian, and Edwardian buildings across the capital.
            Our conservation-focused teams collaborate with planners and custodians to honour original detailing while delivering modern performance.
          </p>
          <p className="text-lg text-charcoal-light leading-relaxed">
            From Chelsea townhouses to Belgravia terraces, we balance provenance with pragmatic project delivery, pairing heritage materials with contemporary scheduling and documentation.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { value: '20+', label: 'Years conserving period architecture' },
              { value: '127', label: 'Checkatrade reviews averaging 5.0' },
              { value: 'RBKC', label: 'Approved & insured for listed works' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/60 bg-white/80 px-6 py-5 shadow-md shadow-black/5">
                <p className="font-serif text-3xl text-heritage-green">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Heritage Services */}
      <Section padding="lg" background="warm">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-parchment px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate">
            Conservation studio
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal text-balance">
            Specialist heritage restoration services delivered end-to-end
          </h2>
          <p className="text-lg text-charcoal-light">
            Traditional craft meets contemporary project management. Every specification is documented with conservation officers in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              variant={service.featured ? 'featured' : 'default'}
            />
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-3xl border border-parchment/80 bg-cream/60 px-6 py-6 shadow-inner shadow-white">
          <p className="text-sm text-charcoal-light">
            Detailed scopes, lime and mineral paint schedules, drone inspections & phased programme planning available on request.
          </p>
          <div className="flex gap-3">
            <Button href="/services" variant="outline">
              View services
            </Button>
            <Button href="/get-free-quote" variant="primary">
              Book survey
            </Button>
          </div>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section padding="lg" background="default">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px] items-stretch">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-parchment px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate">
              Why choose us
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
              Conservation methodology, transparent programme, impeccable finishes
            </h2>
            <p className="text-charcoal-light text-lg">
              Our London studio combines heritage craftspeople with digital reporting, ensuring every phase is documented for conservation officers and homeowners alike.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {differentiators.map((item, index) => (
                <div key={item.title} className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-inner shadow-white/40">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-heritage-green/10 text-heritage-green font-semibold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-charcoal">{item.title}</h3>
                  </div>
                  <p className="text-sm text-charcoal-light">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-card relative overflow-hidden bg-heritage-green text-cream">
            <div className="absolute inset-0 bg-gradient-to-br from-heritage-green-dark via-heritage-green to-heritage-green-light opacity-95"></div>
            <div className="relative z-10 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-brass">Site survey</p>
                <h3 className="mt-3 font-serif text-2xl font-semibold">Free heritage survey & diagnostic report</h3>
              </div>
              <ul className="space-y-4 text-sm text-cream/90">
                {[
                  'No-obligation consultation with conservation lead',
                  'Detailed written quotation & phased scheduling',
                  'Material pairings and colour boards curated in-house',
                  'Compliance guidance for listed and conservation zones',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-brass mt-0.5">◆</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button href="/get-free-quote" variant="secondary" size="lg" className="w-full">
                Request Free Survey
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Service Areas - Chelsea Focus */}
      <Section padding="lg" background="warm">
        <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-parchment px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate">
            Service areas
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
            Chelsea roots, London-wide reach
          </h2>
          <p className="text-lg text-charcoal-light">
            Conservation knowledge for Royal Borough of Kensington & Chelsea, Westminster, Camden, Hammersmith & Fulham and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredLocations.map((location) => (
            <AreaCard key={location.id} location={location} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-charcoal-light">
            Also serving: Mayfair, Notting Hill, Westminster, St James&rsquo;s, Knightsbridge, Hampstead and Dulwich.
          </p>
          <Button href="/chelsea-decorators" variant="primary" size="lg">
            Discover Chelsea services
          </Button>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section padding="lg" background="default">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-parchment px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate">
            Case studies
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
            Recent heritage restoration commissions
          </h2>
          <p className="text-lg text-charcoal-light">
            Georgian, Victorian and Edwardian projects combining conservation-grade materials with discreet modern upgrades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/gallery" variant="outline" size="lg">
            View full portfolio
          </Button>
        </div>
      </Section>

      {/* Testimonials */}
      <Section padding="lg" background="warm">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-parchment px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal">
            Trusted across Chelsea, Belgravia, Kensington & beyond
          </h2>
          <p className="text-lg text-charcoal-light">
            Client feedback documented via Checkatrade, Houzz and direct references.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-slate">
            Rated 5.0 stars on Checkatrade with over 127 published reviews
          </p>
        </div>
      </Section>

      {/* Final CTA */}
      <Section padding="lg" background="dark" className="border-none">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <p className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brass">
            Start your restoration
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream">
            Ready to transform your period property?
          </h2>
          <p className="text-xl text-cream/85">
            Arrange a complimentary heritage survey. We&rsquo;ll assess substrates, recommend materials and provide a transparent programme.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/get-free-quote" variant="secondary" size="lg">
              Request free survey
            </Button>
            <Button
              href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`}
              variant="outline"
              size="lg"
              className="!border-white !text-cream hover:!bg-cream hover:!text-heritage-green"
            >
              Call {SITE_CONFIG.contact.phone}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
