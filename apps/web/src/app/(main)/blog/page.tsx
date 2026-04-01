'use client';

import { useState } from 'react';
import { blogPosts } from '@/data/blogPosts';
import CTABanner from '@/components/shared/CTABanner';
import {
  BlogHeroSection,
  BlogCategoryFilter,
  BlogFeaturedArticles,
  BlogArticlesGrid,
} from '@/components/(main)/blog';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(blogPosts.map((post) => post.category)))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const heroStories = filteredPosts.filter((post) => post.spotlight);
  const gridStories = filteredPosts.filter((post) => !post.spotlight);

  const handleReset = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-24">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          <BlogHeroSection />

          <BlogCategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          <BlogFeaturedArticles articles={heroStories} />

          <BlogArticlesGrid
            articles={gridStories}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            totalResults={filteredPosts.length}
            onReset={handleReset}
          />

          <CTABanner />
        </div>
      </div>
    </div>
  );
}
