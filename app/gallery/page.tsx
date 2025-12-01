import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import ProjectCard from '@/components/ui/ProjectCard';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Heritage Restoration Gallery | London Heritage Decorating',
  description: 'View our portfolio of heritage restoration projects across London. Period properties, listed buildings and conservation work in Chelsea, Belgravia and beyond.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        subtitle="Our Work"
        title="Heritage Restoration Gallery"
        description="Recent projects showcasing our expertise in heritage painting and restoration across London's period properties."
        background="warm"
      />

      <Section padding="lg" background="default">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>
    </>
  );
}
