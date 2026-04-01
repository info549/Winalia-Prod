'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  staggerContainer, 
  columnVariants,
  childVariants,
  sectionVariants,
  cardsViewport,
  sectionViewport
} from '@/components/shared/AnimationConfig';
import type { BlogPost } from '@/data/blogPosts';

interface ArticlesGridProps {
  articles: BlogPost[];
  activeCategory: string;
  searchQuery: string;
  totalResults: number;
  onReset: () => void;
}

export function BlogArticlesGrid({ 
  articles, 
  activeCategory, 
  searchQuery, 
  totalResults,
  onReset 
}: ArticlesGridProps) {
  return (
    <motion.section
      key={activeCategory}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-4"
    >
      <motion.div variants={childVariants} className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{activeCategory === 'All' ? 'All Articles' : activeCategory}</h2>
      </motion.div>
      {searchQuery && (
        <span className="text-sm text-gray-500">
          {totalResults} {totalResults === 1 ? 'result' : 'results'} for &quot;{searchQuery}&quot;
        </span>
      )}
      
      {articles.length > 0 ? (
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={cardsViewport}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              variants={columnVariants}
              custom={{ delay: index * 0.4 + 0.5 }}
              whileHover={{ y: -4, boxShadow: '0 25px 50px -20px rgba(116,20,255,0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-3xl border border-purple-100/80 bg-white p-6 shadow-[0_18px_45px_-40px_rgba(116,20,255,0.35)] will-change-transform"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/0 to-purple-50/0 group-hover:from-purple-50/30 group-hover:to-rose-50/30 transition-colors duration-300 -z-10"></div>
              
              <div className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${article.accent} px-4 py-1 text-xs font-semibold text-gray-900/80`}>
                {article.badge}
                <span className="h-1 w-1 rounded-full bg-white/60" />
                {article.category}
              </div>
              
              <h3 className="mt-4 text-2xl font-bold text-gray-900 group-hover:text-winalia-violet transition-colors">{article.title}</h3>
              
              <p className="mt-2 text-base text-gray-600">{article.excerpt}</p>
              
              <div className="mt-6 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-gray-400">
                <span className="flex items-center gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-purple-400/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>
                  {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-purple-400/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  {article.readTime}
                </span>
              </div>
              
              <Link 
                href={`/blog/${article.slug}`} 
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 group-hover:text-winalia-violet transition-colors"
              >
                Read article
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </motion.article>
          ))}
        </motion.div>
      ) : (
        <motion.div
          key={`${activeCategory}-empty`}
          variants={childVariants}
          className="rounded-3xl border border-purple-50 bg-purple-50/40 p-8 text-center"
        >
          <p className="text-sm font-semibold text-purple-700">No stories yet for this category — check back soon.</p>
          <button 
            onClick={onReset}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-winalia-violet"
          >
            View all articles
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      )}  
    </motion.section>
  );
}
