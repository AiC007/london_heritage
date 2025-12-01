import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden bg-off-white">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
        {/* Placeholder - replace with actual Image component when images are available */}
        <div className="w-full h-full bg-gradient-to-br from-slate to-charcoal-light flex items-center justify-center">
          <svg className="w-16 h-16 text-warm-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        {/* When images are available:
        <Image
          src={project.imageUrl}
          alt={project.imageAlt}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        */}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="px-3 py-1 bg-heritage-green/10 text-heritage-green text-xs font-semibold rounded-full">
            {project.serviceType}
          </span>
          <span className="px-3 py-1 bg-brass/10 text-brass-light text-xs font-semibold rounded-full">
            {project.location}
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-charcoal mb-2 group-hover:text-heritage-green transition-colors">
          {project.title}
        </h3>

        <p className="text-charcoal-light text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex justify-between items-center pt-4 border-t border-warm-white">
          <span className="text-xs text-slate font-medium">{project.propertyType}</span>
          <span className="text-heritage-green font-semibold text-sm flex items-center group-hover:translate-x-1 transition-transform">
            View Details
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
