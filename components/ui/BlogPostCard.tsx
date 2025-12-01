import Link from 'next/link';
import { BlogPost } from '@/lib/types';

interface BlogPostCardProps {
  post: BlogPost;
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <Link href={`/news/${post.slug}`}>
      <article className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
        {/* Featured Image */}
        <div className="relative h-52 overflow-hidden bg-off-white">
          {/* Placeholder - replace with actual Image component when images are available */}
          <div className="w-full h-full bg-gradient-to-br from-heritage-green-light to-heritage-green flex items-center justify-center">
            <svg className="w-16 h-16 text-cream/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-3 mb-3 text-sm">
            <span className="px-3 py-1 bg-brass/10 text-brass text-xs font-semibold rounded-full">
              {post.category}
            </span>
            <time className="text-slate" dateTime={post.publishedDate}>
              {formatDate(post.publishedDate)}
            </time>
          </div>

          <h3 className="font-serif text-xl font-semibold text-charcoal mb-3 group-hover:text-heritage-green transition-colors">
            {post.title}
          </h3>

          <p className="text-charcoal-light text-sm leading-relaxed mb-4 flex-grow">
            {post.excerpt}
          </p>

          <div className="flex items-center text-heritage-green font-semibold text-sm group-hover:translate-x-2 transition-transform pt-4 border-t border-warm-white">
            Read Article
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
}
