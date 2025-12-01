import { Testimonial } from '@/lib/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-warm-white">
      {/* Star Rating */}
      <div className="flex mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 text-gold fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-charcoal-light leading-relaxed mb-6 flex-grow">
        <svg className="w-8 h-8 text-brass/20 mb-2" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <p className="text-sm md:text-base italic">"{testimonial.text}"</p>
      </blockquote>

      {/* Author Info */}
      <div className="border-t border-warm-white pt-4">
        <p className="font-serif font-semibold text-charcoal text-lg">{testimonial.name}</p>
        <p className="text-slate text-sm mt-1">{testimonial.location}</p>
        {testimonial.serviceType && (
          <p className="text-heritage-green text-xs mt-2 font-medium">{testimonial.serviceType}</p>
        )}
      </div>
    </div>
  );
}
