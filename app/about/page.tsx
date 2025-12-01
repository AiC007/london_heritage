import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About Us | London Heritage Decorating',
  description: '20+ years experience in heritage painting and restoration. Trusted specialists for period properties, listed buildings and conservation work across London.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        subtitle="Est. 2003"
        title="About London Heritage Decorating"
        description="London's trusted heritage painting and restoration specialists with over 20 years of experience preserving period properties."
        background="warm"
      />

      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-charcoal mb-6">Our Story</h2>
          <div className="prose prose-lg max-w-none text-charcoal-light space-y-4">
            <p>
              Founded in 2003, London Heritage Decorating has established itself as London's premier specialist
              in heritage painting and restoration. Based in Chelsea, we have dedicated over two decades to
              preserving and enhancing the capital's period properties.
            </p>
            <p>
              Our passion for architectural heritage drives everything we do. We understand that period buildings
              require specialist knowledge, traditional techniques, and patience – qualities that define our approach
              to every project.
            </p>
          </div>
        </div>
      </Section>

      <Section padding="lg" background="warm">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-charcoal mb-8">Our Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Heritage Knowledge</h3>
              <p className="text-charcoal-light">
                Deep understanding of Victorian, Georgian, and Edwardian building methods and materials,
                ensuring authentic restoration.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Conservation Compliance</h3>
              <p className="text-charcoal-light">
                Extensive experience working with conservation officers, particularly RBKC, on listed
                building and conservation area projects.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Traditional Skills</h3>
              <p className="text-charcoal-light">
                Mastery of heritage techniques including lime plastering, French polishing, traditional
                glazing, and period paint finishes.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">Quality Assurance</h3>
              <p className="text-charcoal-light">
                Fully insured, DBS-checked team members, and Checkatrade approved with consistently
                excellent reviews.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section padding="lg" background="default">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-charcoal mb-6">Accreditations & Insurance</h2>
          <div className="flex flex-wrap gap-4">
            {SITE_CONFIG.accreditations.map((badge, index) => (
              <div key={index} className="px-6 py-3 bg-heritage-green/10 border border-heritage-green/20 rounded-lg">
                <span className="text-heritage-green font-semibold">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section padding="lg" background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Work With Us</h2>
          <p className="text-xl text-cream/90 mb-8">
            Discover how our heritage expertise can benefit your period property project.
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
