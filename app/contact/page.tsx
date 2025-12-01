import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import { SITE_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact Us | London Heritage Decorating',
  description: 'Contact London Heritage Decorating for heritage painting and restoration services. Based in Chelsea, serving London period properties. Call 020 7946 0958.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        subtitle="Get In Touch"
        title="Contact London Heritage Decorating"
        description="Speak to our heritage specialists about your period property project. We're here to help with expert advice and free surveys."
        background="warm"
      />

      <Section padding="lg" background="default">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">Get In Touch</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-charcoal mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Phone
                  </h3>
                  <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`} className="text-lg text-heritage-green hover:underline">
                    {SITE_CONFIG.contact.phone}
                  </a>
                  <p className="text-sm text-charcoal-light mt-1">Mon-Fri: 8am-6pm, Sat: 9am-2pm</p>
                </div>

                <div>
                  <h3 className="font-semibold text-charcoal mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email
                  </h3>
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-lg text-heritage-green hover:underline">
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>

                <div>
                  <h3 className="font-semibold text-charcoal mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-heritage-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Address
                  </h3>
                  <p className="text-charcoal-light">
                    {SITE_CONFIG.contact.address.street}<br />
                    {SITE_CONFIG.contact.address.city}<br />
                    {SITE_CONFIG.contact.address.postcode}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-charcoal mb-3">Service Areas</h3>
                  <div className="flex flex-wrap gap-2">
                    {SITE_CONFIG.serviceAreas.slice(0, 6).map((area, index) => (
                      <span key={index} className="px-3 py-1 bg-heritage-green/10 text-heritage-green text-sm rounded-full">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-warm-white rounded-xl p-8">
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">Send Us a Message</h2>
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
                  <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="property-location" className="block text-sm font-medium text-charcoal mb-1">Property Location</label>
                  <input
                    type="text"
                    id="property-location"
                    name="property-location"
                    placeholder="e.g. Chelsea SW3"
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-charcoal mb-1">Service Interested In</label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  >
                    <option value="">Please select...</option>
                    <option value="brick-restoration">Brick Restoration</option>
                    <option value="lime-plaster">Lime Plaster & Render</option>
                    <option value="sash-windows">Sash Window Restoration</option>
                    <option value="wallpaper">Wallpaper Hanging</option>
                    <option value="exterior-painting">Exterior Painting</option>
                    <option value="heritage-painting">Heritage Painting</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-2 border border-warm-white rounded-lg focus:ring-2 focus:ring-heritage-green focus:border-transparent"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-heritage-green text-cream font-semibold rounded-lg hover:bg-heritage-green-dark hover:shadow-lg transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
