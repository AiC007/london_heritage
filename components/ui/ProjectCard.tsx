import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[32px] border border-white/60 bg-white/80 backdrop-blur shadow-xl shadow-black/5 transition-all duration-500 hover:-translate-y-1">
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-60"></div>
        <div className="absolute inset-4 rounded-[24px] border border-white/40"></div>
        <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#c5baa4] via-[#a08a6b] to-[#2a332f] flex items-center justify-center">
          {/* Placeholder - replace with actual Image component when images are available */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),transparent_55%)]"></div>
          <svg className="w-16 h-16 text-warm-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {/* When images are available:
          <Image
            src={project.imageUrl}
            alt={project.imageAlt}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          */}
        </div>
        <div className="absolute top-5 left-5 flex gap-2">
          <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-heritage-green">
            {project.serviceType}
          </span>
          <span className="rounded-full bg-heritage-green/80 px-3 py-1 text-xs font-semibold text-cream">
            {project.location}
          </span>
        </div>
      </div>

      <div className="p-7">
        <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3 group-hover:text-heritage-green transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-charcoal-light leading-relaxed mb-6">
          {project.description}
        </p>
        <div className="flex items-center justify-between border-t border-white/60 pt-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate mb-1">Property Type</p>
            <p className="font-medium text-charcoal">{project.propertyType}</p>
          </div>
          <button className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-heritage-green/40 text-heritage-green transition-all duration-300 group-hover:bg-heritage-green group-hover:text-cream">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
