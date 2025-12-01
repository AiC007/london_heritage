import { Metadata } from 'next';
import PageHeader from '@/components/ui/PageHeader';
import Section from '@/components/ui/Section';
import BlogPostCard from '@/components/ui/BlogPostCard';
import { blogPosts } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Heritage Decorating News & Guides | London Heritage Decorating',
  description: 'Expert guides on heritage painting, restoration techniques, RBKC regulations and period property maintenance for London homeowners.',
  alternates: { canonical: '/news' },
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        subtitle="News & Guides"
        title="Heritage Decorating News & Restoration Guides"
        description="Expert insights, practical guides, and the latest news on heritage painting and restoration for period properties."
        background="warm"
      />

      <Section padding="lg" background="default">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </Section>
    </>
  );
}
