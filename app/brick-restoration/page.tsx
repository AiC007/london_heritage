import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Brick Restoration for Heritage Properties London | LHD',
  description: 'Expert brick restoration for Victorian & Georgian properties in London. Traditional lime mortar repointing, brick cleaning & repair. Free survey. RBKC approved.',
  keywords: [
    'brick restoration London',
    'Victorian brickwork repair',
    'lime mortar repointing',
    'heritage brick cleaning',
    'period property brickwork',
    'conservation brickwork London',
  ],
  alternates: {
    canonical: '/brick-restoration',
  },
};

export default function BrickRestorationPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Brick Restoration', url: '/brick-restoration' },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(
            'Brick Restoration for Heritage Properties',
            'Professional brick restoration, repointing, and cleaning for Victorian and Georgian buildings in London',
            `${SITE_CONFIG.url}/brick-restoration`
          ),
          breadcrumbSchema(breadcrumbs),
        ]}
      />

      <PageHeader
        subtitle="Heritage Brickwork Services"
        title="Brick Restoration for Heritage Properties in London"
        description="Specialist brick restoration for period and listed buildings. Expert repointing with traditional lime mortar, gentle brick cleaning, and structural brickwork repair."
        background="warm"
      />

      {/* Introduction */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Specialist Brick Restoration for Heritage Properties in London
          </h2>
          <div className="prose prose-lg max-w-none text-charcoal-light space-y-4">
            <p>
              London Heritage Decorating provides expert brick restoration services for Victorian, Georgian, and Edwardian
              properties across London. Our specialist team understands the unique characteristics of heritage brickwork
              and uses traditional methods to preserve and restore period buildings.
            </p>
            <p>
              We work extensively with listed buildings and properties in conservation areas, ensuring all restoration work
              meets heritage standards and RBKC conservation requirements. From lime mortar repointing to sympathetic brick
              cleaning, we deliver exceptional results that respect your property's architectural heritage.
            </p>
          </div>
        </div>
      </Section>

      {/* Victorian & Georgian Brickwork Expertise */}
      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Victorian & Georgian Brick Restoration Expertise
          </h2>
          <p className="text-lg text-charcoal-light mb-8">
            Period brickwork requires specialist knowledge and traditional techniques to preserve its integrity and character:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Lime Mortar Repointing</h3>
              <p className="text-charcoal-light mb-4">
                Traditional lime mortar repointing using breathable materials that allow moisture movement – essential
                for heritage buildings. We match original mortar composition, color, and pointing style.
              </p>
              <ul className="space-y-2 text-sm text-charcoal-light">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Hot lime putty mortar mixing
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Period-appropriate mortar analysis
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Traditional pointing techniques
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Heritage Brick Cleaning</h3>
              <p className="text-charcoal-light mb-4">
                Gentle, sympathetic brick cleaning methods that remove pollution and paint without damaging the brick surface.
                We use low-pressure techniques approved for conservation work.
              </p>
              <ul className="space-y-2 text-sm text-charcoal-light">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  DOFF steam cleaning
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Poultice paint removal
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Conservation-approved methods
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Brick Repair & Replacement</h3>
              <p className="text-charcoal-light mb-4">
                Careful repair and replacement of damaged bricks using period-matched materials. We source reclaimed bricks
                or hand-make new bricks to match original specifications.
              </p>
              <ul className="space-y-2 text-sm text-charcoal-light">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Reclaimed brick sourcing
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Brick slip repairs
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Structural brickwork repair
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Facade Restoration</h3>
              <p className="text-charcoal-light mb-4">
                Complete facade restoration for period buildings, addressing weathering, pollution damage, and structural
                issues while preserving architectural features.
              </p>
              <ul className="space-y-2 text-sm text-charcoal-light">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Facade survey & assessment
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Ornamental brickwork repair
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-heritage-green flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Terracotta restoration
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Our Process */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Our Brick Restoration Process
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-heritage-green rounded-full flex items-center justify-center text-cream font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">Survey & Assessment</h3>
                <p className="text-charcoal-light">
                  Comprehensive survey of brickwork condition, mortar analysis, and identification of issues. Photographic
                  documentation and detailed report provided.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-heritage-green rounded-full flex items-center justify-center text-cream font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">Method Statement & Specification</h3>
                <p className="text-charcoal-light">
                  Detailed method statement for conservation work, including mortar mix specifications and proposed techniques.
                  Submitted to conservation officers if required.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-heritage-green rounded-full flex items-center justify-center text-cream font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">Careful Preparation</h3>
                <p className="text-charcoal-light">
                  Gentle removal of failed mortar to appropriate depth, cleaning of joints, and preparation of brick faces.
                  All work carried out with hand tools to avoid damage.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-heritage-green rounded-full flex items-center justify-center text-cream font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">Traditional Lime Mortar Application</h3>
                <p className="text-charcoal-light">
                  Repointing with period-appropriate lime mortar, using traditional techniques and tools. Work carried out
                  in suitable weather conditions for proper curing.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-heritage-green rounded-full flex items-center justify-center text-cream font-bold flex-shrink-0">
                5
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">Protection & Curing</h3>
                <p className="text-charcoal-light">
                  Proper protection during curing period, with monitoring and maintenance as required. Final inspection
                  and sign-off.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Conservation & Listed Buildings */}
      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Conservation & Listed Building Compliance
          </h2>
          <p className="text-lg text-charcoal-light mb-6">
            We have extensive experience working with listed buildings and conservation areas across London:
          </p>

          <div className="bg-white rounded-xl p-8 border border-warm-white">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-heritage-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-charcoal-light">
                  <strong className="text-charcoal">RBKC Conservation Approval:</strong> Regular work with Royal Borough of Kensington & Chelsea conservation officers
                </span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-heritage-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-charcoal-light">
                  <strong className="text-charcoal">Listed Building Consent:</strong> Documentation and method statements for listed building applications
                </span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-heritage-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-charcoal-light">
                  <strong className="text-charcoal">Traditional Materials:</strong> Use of conservation-approved materials and techniques
                </span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-heritage-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-charcoal-light">
                  <strong className="text-charcoal">Heritage Consultants:</strong> Collaboration with heritage architects and conservation consultants
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Areas We Serve */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Areas We Serve
          </h2>
          <p className="text-lg text-charcoal-light mb-6">
            We provide expert brick restoration services across London, with particular expertise in:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {['Chelsea SW3 SW10', 'Belgravia SW1', 'Kensington W8', 'South Kensington SW7', 'Knightsbridge SW1X', 'Mayfair W1', 'Notting Hill W11', 'Westminster SW1'].map((area) => (
              <div key={area} className="px-4 py-3 bg-warm-white rounded-lg text-center border border-heritage-green/10">
                <span className="text-charcoal font-medium text-sm">{area}</span>
              </div>
            ))}
          </div>

          <div className="bg-heritage-green/5 border border-heritage-green/20 rounded-xl p-6 text-center">
            <p className="text-charcoal-light mb-4">
              <strong className="text-heritage-green">Special focus on Chelsea:</strong> For brick restoration services specifically in Chelsea SW3 SW10, visit our dedicated Chelsea page:
            </p>
            <Button href="/chelsea/brick-restoration" variant="primary">
              Chelsea Brick Restoration Services
            </Button>
          </div>
        </div>
      </Section>

      {/* Related Services */}
      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Related Heritage Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/lime-plaster-render" className="p-6 bg-white rounded-lg border border-warm-white hover:border-heritage-green hover:shadow-lg transition-all">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Lime Plaster & Render</h3>
              <p className="text-sm text-charcoal-light">Breathable lime plaster for heritage walls</p>
            </Link>
            <Link href="/exterior-painting" className="p-6 bg-white rounded-lg border border-warm-white hover:border-heritage-green hover:shadow-lg transition-all">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Exterior Painting</h3>
              <p className="text-sm text-charcoal-light">Period-appropriate exterior decoration</p>
            </Link>
            <Link href="/sash-window-restoration" className="p-6 bg-white rounded-lg border border-warm-white hover:border-heritage-green hover:shadow-lg transition-all">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Sash Window Restoration</h3>
              <p className="text-sm text-charcoal-light">Complete sash window overhaul & decoration</p>
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section padding="lg" background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Request Your Free Brick Restoration Survey
          </h2>
          <p className="text-xl text-cream/90 mb-8">
            Contact us for a complimentary survey and quotation for your heritage brickwork project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/get-free-quote" variant="secondary" size="lg">
              Get Free Quote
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
