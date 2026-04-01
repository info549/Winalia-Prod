import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blogPosts';
import CTABanner from '@/components/shared/CTABanner';
import {
  BlogArticleHero,
  BlogArticleContent,
  BlogKeepLearning,
  BlogNavigationCards,
} from '@/components/(main)/blog-slug';

type BlogArticlePageParams = { slug: string };

type BlogArticlePageProps = {
  params: Promise<BlogArticlePageParams>;
};

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;

  const postIndex = blogPosts.findIndex((post) => post.slug === slug);
  if (postIndex === -1) {
    notFound();
  }

  const post = blogPosts[postIndex];
  const previous = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const next = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;
  
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-24">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          <BlogArticleHero post={post} />
          <BlogArticleContent post={post} />
          <BlogKeepLearning />
          <BlogNavigationCards previous={previous} next={next} />
          <CTABanner />
        </div>
      </div>
    </div>
  );
}
