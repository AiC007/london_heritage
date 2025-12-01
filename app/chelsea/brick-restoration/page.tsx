import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { SITE_CONFIG } from '@/lib/config';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Brick Restoration Chelsea SW3 SW10 | Heritage Specialists',
  description: 'Expert brick restoration for Chelsea period properties. Traditional lime mortar repointing, Victorian & Georgian brickwork repair. RBKC approved. Free survey.',
  keywords: [
    'brick restoration Chelsea',
    'SW3 brickwork repair',
    'SW10 repointing',
    'Chelsea lime mortar',
    'Victorian brick Chelsea',
    'RBKC brick restoration',
  ],
  alternates: {
    canonical: '/chelsea/brick-restoration',
  },
};

export default function ChelseaBrickRestorationPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Chelsea Decorators', url: '/chelsea-decorators' },
    { name: 'Brick Restoration', url: '/chelsea/brick-restoration' },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(
            'Brick Restoration Chelsea SW3 SW10',
            'Specialist brick restoration for Chelsea period properties using traditional lime mortar and conservation techniques',
            `${SITE_CONFIG.url}/chelsea/brick-restoration`
          ),
          breadcrumbSchema(breadcrumbs),
        ]}
      />

      <PageHeader
        subtitle="Chelsea SW3 SW10 Heritage Brickwork"
        title="Brick Restoration for Period Properties in Chelsea SW3 SW10"
        description="Specialist brick restoration for Chelsea's Victorian and Georgian properties. Traditional lime mortar repointing, facade restoration, and conservation-approved brick cleaning. RBKC compliant."
        background="warm"
      />

      {/* Introduction - Chelsea Focused */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Heritage Brick Restoration Specialists in Chelsea
          </h2>
          <div className="prose prose-lg max-w-none text-charcoal-light space-y-4">
            <p>
              Chelsea's period properties – from Victorian terraces along Kings Road to Georgian townhouses on Cheyne Walk –
              require specialist knowledge for proper brickwork restoration. London Heritage Decorating has extensive
              experience with Chelsea's distinctive brick architecture, working regularly with Royal Borough of Kensington
              & Chelsea (RBKC) conservation officers.
            </p>
            <p>
              Many Chelsea properties are listed buildings or sit within conservation areas, demanding careful attention to
              traditional materials and techniques. We use authentic lime mortar mixes, hand-matched to original specifications,
              ensuring breathable, flexible pointing that protects period brickwork from moisture damage.
            </p>
            <p>
              Whether you're restoring a Victorian townhouse near Cadogan Square, maintaining a Georgian property in
              Chelsea Square, or repointing a mansion block facade, our team delivers conservation-quality results that
              preserve your property's architectural heritage.
            </p>
          </div>
        </div>
      </Section>

      {/* Chelsea-Specific Services */}
      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Our Chelsea Brick Restoration Services
          </h2>

          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                Victorian Terrace Repointing
              </h3>
              <p className="text-charcoal-light mb-4">
                Chelsea's Victorian terraces – characteristic of SW3 and SW10 – feature distinctive London stock brick
                with fine lime mortar joints. We carefully replicate original pointing styles and mortar composition.
              </p>
              <p className="text-sm text-heritage-green font-medium">
                Common in: Kings Road, Fulham Road, Worlds End, Chelsea Embankment areas
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                Georgian Townhouse Facade Restoration
              </h3>
              <p className="text-charcoal-light mb-4">
                Georgian properties around Cheyne Walk and Chelsea Square require particularly sensitive restoration,
                often involving listed building consent. We provide full documentation and work to RBKC specifications.
              </p>
              <p className="text-sm text-heritage-green font-medium">
                Common in: Cheyne Walk, Chelsea Square, Royal Hospital Road, Tite Street
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                Mansion Block Brickwork Maintenance
              </h3>
              <p className="text-charcoal-light mb-4">
                Late Victorian and Edwardian mansion blocks throughout Chelsea require coordinated facade maintenance.
                We work with freeholders and management companies on comprehensive repointing programs.
              </p>
              <p className="text-sm text-heritage-green font-medium">
                Common in: Sloane Avenue, Chelsea Manor Street, Oakley Street
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border border-warm-white">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                Chelsea Mews House Restoration
              </h3>
              <p className="text-charcoal-light mb-4">
                Converted mews properties present unique challenges with mixed brickwork and altered facades. We restore
                period character while accommodating modern modifications.
              </p>
              <p className="text-sm text-heritage-green font-medium">
                Common in: Various Chelsea mews locations
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* RBKC Chelsea Conservation */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Working Within Chelsea Conservation Areas
          </h2>
          <p className="text-lg text-charcoal-light mb-6">
            Most of Chelsea falls within one of several RBKC conservation areas, each with specific planning requirements:
          </p>

          <div className="bg-heritage-green/5 border-2 border-heritage-green/20 rounded-xl p-8 mb-8">
            <h3 className="font-serif text-xl font-semibold text-charcoal mb-4">
              Chelsea Conservation Area Expertise
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brass flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-charcoal">Cheyne Conservation Area:</strong>
                  <span className="text-charcoal-light"> Historic riverside area with strict controls on materials and techniques</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brass flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-charcoal">Chelsea Park/Carlyle Conservation Area:</strong>
                  <span className="text-charcoal-light"> Garden square area requiring careful facade treatment</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-6 h-6 text-brass flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <strong className="text-charcoal">Royal Hospital Conservation Area:</strong>
                  <span className="text-charcoal-light"> Adjacent to historic Royal Hospital requiring sensitive restoration</span>
                </div>
              </li>
            </ul>
          </div>

          <p className="text-charcoal-light">
            We handle all aspects of conservation area compliance, from mortar analysis and method statements to
            liaison with RBKC planning and conservation officers. Our documentation package includes before/during/after
            photography, material specifications, and technical details required for listed building consent applications.
          </p>
        </div>
      </Section>

      {/* The Process for Chelsea Projects */}
      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Our Process for Chelsea Brick Restoration Projects
          </h2>

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6 border-l-4 border-heritage-green">
              <h3 className="font-semibold text-charcoal mb-2">1. Free Chelsea Property Survey</h3>
              <p className="text-sm text-charcoal-light">
                On-site assessment of your Chelsea property's brickwork, with immediate identification of conservation
                requirements and RBKC planning considerations.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-heritage-green">
              <h3 className="font-semibold text-charcoal mb-2">2. Mortar Analysis & Specification</h3>
              <p className="text-sm text-charcoal-light">
                Laboratory analysis of existing mortar (if required for listed buildings), with custom mix design to match
                original composition and appearance.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-heritage-green">
              <h3 className="font-semibold text-charcoal mb-2">3. RBKC Documentation (if required)</h3>
              <p className="text-sm text-charcoal-light">
                Preparation of method statements, technical specifications, and supporting documentation for conservation
                officer review or listed building consent applications.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-heritage-green">
              <h3 className="font-semibold text-charcoal mb-2">4. Traditional Lime Mortar Repointing</h3>
              <p className="text-sm text-charcoal-light">
                Careful hand-raking of joints, mixing of hot lime putty mortar, and repointing using traditional techniques
                appropriate to your property's age and type.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 border-l-4 border-heritage-green">
              <h3 className="font-semibold text-charcoal mb-2">5. Quality Assurance & Handover</h3>
              <p className="text-sm text-charcoal-light">
                Final inspection, protection during curing, photographic record, and maintenance advice specific to Chelsea's
                climate and pollution levels.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Why Choose Us for Chelsea */}
      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Why Chelsea Homeowners Choose Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brass/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-2">Local Chelsea Knowledge</h3>
                <p className="text-sm text-charcoal-light">
                  Deep understanding of Chelsea property types, building methods, and local conservation requirements
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brass/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-2">RBKC Approved Contractors</h3>
                <p className="text-sm text-charcoal-light">
                  Regular collaboration with RBKC conservation officers on listed building and conservation area projects
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brass/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-2">Minimal Disruption</h3>
                <p className="text-sm text-charcoal-light">
                  Respectful working practices suitable for Chelsea's residential environment, including weekend/evening work if required
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-brass/20 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-brass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-charcoal mb-2">Premium Materials Only</h3>
                <p className="text-sm text-charcoal-light">
                  Traditional lime putty mortars, conservation-grade materials, and period-matched bricks for repairs
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Related Chelsea Services */}
      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Related Chelsea Heritage Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/chelsea/lime-plaster" className="p-6 bg-white rounded-lg border border-warm-white hover:border-heritage-green hover:shadow-lg transition-all">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Lime Plaster Chelsea</h3>
              <p className="text-sm text-charcoal-light">Interior lime plaster for Chelsea period properties</p>
            </Link>
            <Link href="/chelsea/exterior-painting" className="p-6 bg-white rounded-lg border border-warm-white hover:border-heritage-green hover:shadow-lg transition-all">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Exterior Painting Chelsea</h3>
              <p className="text-sm text-charcoal-light">Period-appropriate exterior decoration</p>
            </Link>
            <Link href="/chelsea/sash-window-restoration" className="p-6 bg-white rounded-lg border border-warm-white hover:border-heritage-green hover:shadow-lg transition-all">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">Sash Windows Chelsea</h3>
              <p className="text-sm text-charcoal-light">Complete sash window restoration</p>
            </Link>
          </div>

          <div className="mt-8 text-center">
            <Link href="/chelsea-decorators" className="text-heritage-green font-semibold hover:underline">
              ← Back to Chelsea Decorators Overview
            </Link>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section padding="lg" background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Free Brick Restoration Survey for Chelsea Properties
          </h2>
          <p className="text-xl text-cream/90 mb-8">
            Contact us for a complimentary survey of your Chelsea property's brickwork with expert recommendations
            for restoration and conservation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/get-free-quote" variant="secondary" size="lg">
              Request Free Chelsea Survey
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
