import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Get Free Heritage Survey | London Heritage Decorating',
  description: 'Request a free, no-obligation survey for your heritage painting and restoration project. Expert advice and detailed quotations for London period properties.',
  alternates: { canonical: '/get-free-quote' },
};

export default function GetFreeQuotePage() {
  return (
    <>
      <PageHeader
        subtitle="No Obligation"
        title="Request Your Free Heritage Survey"
        description="Get expert advice and a detailed quotation for your period property project. Complimentary surveys for all heritage and conservation work."
        background="warm"
      />

      <Section padding="lg" background="default">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Benefits */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">What You Get</h2>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-heritage-green rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cream" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Free Site Survey</h3>
                    <p className="text-sm text-charcoal-light">
                      On-site assessment by our heritage specialists at a time convenient for you.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-heritage-green rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cream" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Detailed Written Quotation</h3>
                    <p className="text-sm text-charcoal-light">
                      Comprehensive breakdown of work required, materials, timescales, and costs.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-heritage-green rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cream" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Heritage Compliance Advice</h3>
                    <p className="text-sm text-charcoal-light">
                      Expert guidance on listed building consent, conservation requirements, and RBKC regulations.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-heritage-green rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cream" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Material & Colour Recommendations</h3>
                    <p className="text-sm text-charcoal-light">
                      Period-appropriate material selection and colour consultation for authentic results.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-heritage-green rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cream" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">No Obligation</h3>
                    <p className="text-sm text-charcoal-light">
                      Completely free with no pressure to proceed. Take time to consider our recommendations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-heritage-green/5 border border-heritage-green/20 rounded-lg">
                <p className="text-sm text-charcoal-light">
                  <strong className="text-heritage-green">Fast response:</strong> We aim to arrange your survey within 48 hours and provide quotations within 5 working days.
                </p>
              </div>
            </div>

            {/* Quote Request Form */}
            <div className="bg-warm-white rounded-xl p-8">
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">Request Free Survey</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1">Phone *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="property-address" className="block text-sm font-medium text-charcoal mb-1">Property Address *</label>
                  <input
                    type="text"
                    id="property-address"
                    name="property-address"
                    required
                    placeholder="Street, Area, Postcode"
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="property-type" className="block text-sm font-medium text-charcoal mb-1">Property Type</label>
                  <select
                    id="property-type"
                    name="property-type"
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  >
                    <option value="">Please select...</option>
                    <option value="victorian-townhouse">Victorian Townhouse</option>
                    <option value="georgian-terrace">Georgian Terrace</option>
                    <option value="period-apartment">Period Apartment</option>
                    <option value="mansion-block">Mansion Block</option>
                    <option value="mews">Mews House</option>
                    <option value="listed-building">Listed Building</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="services" className="block text-sm font-medium text-charcoal mb-1">Services Required *</label>
                  <select
                    id="services"
                    name="services"
                    required
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  >
                    <option value="">Please select...</option>
                    <option value="brick-restoration">Brick Restoration</option>
                    <option value="lime-plaster">Lime Plaster & Render</option>
                    <option value="sash-windows">Sash Window Restoration</option>
                    <option value="wallpaper">Wallpaper Hanging</option>
                    <option value="exterior-painting">Exterior Painting</option>
                    <option value="heritage-painting">Heritage Painting & Restoration</option>
                    <option value="wood-restoration">Wood Restoration & Polishing</option>
                    <option value="multiple">Multiple Services</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="project-details" className="block text-sm font-medium text-charcoal mb-1">Project Details</label>
                  <textarea
                    id="project-details"
                    name="project-details"
                    rows={4}
                    placeholder="Please describe your project, any specific requirements, and preferred survey date/time"
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-heritage-green text-cream font-semibold rounded-lg hover:bg-heritage-green-dark hover:shadow-lg transition-all"
                >
                  Request Free Survey
                </button>

                <p className="text-xs text-charcoal-light text-center">
                  Or call us directly on <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`} className="text-heritage-green font-semibold hover:underline">{SITE_CONFIG.contact.phone}</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
