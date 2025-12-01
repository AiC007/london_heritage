import { Testimonial } from '@/lib/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="relative flex h-full flex-col rounded-[28px] border border-white/70 bg-white/85 p-8 shadow-lg shadow-black/5 transition-all duration-500 hover:-translate-y-1">
      <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-white via-cream to-parchment/60 opacity-70"></div>
      <div className="relative z-10 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <span key={i} className="text-gold text-lg">★</span>
          ))}
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-slate ml-auto">
            Verified
          </span>
        </div>

        <blockquote className="flex-grow text-charcoal leading-relaxed">
          <svg className="mb-3 h-10 w-10 text-brass/40" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-base italic text-balance">&ldquo;{testimonial.text}&rdquo;</p>
        </blockquote>

        <div className="mt-6 border-t border-white/60 pt-4">
          <p className="font-serif text-xl font-semibold text-charcoal">{testimonial.name}</p>
          <p className="text-sm text-slate mt-1">{testimonial.location}</p>
          {testimonial.serviceType && (
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-heritage-green">
              {testimonial.serviceType}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
