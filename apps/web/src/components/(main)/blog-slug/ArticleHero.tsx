'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Tag, Calendar, Share2 } from 'lucide-react';
import { heroVariants, heroViewport } from '@/components/shared/AnimationConfig';
import type { BlogPost } from '@/data/blogPosts';

interface ArticleHeroProps {
  post: BlogPost;
}

export function BlogArticleHero({ post }: ArticleHeroProps) {
  return (
    <motion.section
      variants={heroVariants}
      initial="hidden"
      whileInView="visible"
      viewport={heroViewport}
      className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-8 sm:p-12 text-gray-900 shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)]"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/10 via-transparent to-winalia-rose/10"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
        style={{ backgroundSize: '200% 200%', willChange: 'background-position, opacity' }}
      />
      
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold uppercase tracking-wide text-purple-600">
        <Link href="/blog" className="group inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3 py-1.5 text-purple-600 transition-all hover:-translate-y-1 hover:border-purple-200 hover:shadow-md">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Back to blog
        </Link>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-purple-100 bg-white/80 px-3 py-1.5">{post.date || 'Oct 29, 2025'}</span>
          <button className="group rounded-full border border-purple-100 bg-white/80 p-1.5 text-purple-600 transition-all hover:-translate-y-1 hover:border-purple-200 hover:shadow-md">
            <Share2 className="h-4 w-4 transition-transform group-hover:scale-110" />
          </button>
        </div>
      </div>
      
      <div className="mt-6 space-y-6">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
          {post.title || 'Gaming trends: what crossover events mean for prize pools in 2026'}
        </h1>
        
        <p className="mt-4 text-base text-gray-600 sm:text-lg">
          {post.excerpt || 'Brands are entering ranked ecosystems—here is how to prep your team for the shift.'}
        </p>
        
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <Clock className="h-3.5 w-3.5 text-purple-500" />
            {post.readTime || '9 min read'}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <Tag className="h-3.5 w-3.5 text-purple-500" />
            {post.category || 'Gaming Trends'}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">
            <Calendar className="h-3.5 w-3.5 text-purple-500" />
            {post.date || 'Oct 29, 2025'}
          </span>
        </div>
      </div>
    </motion.section>
  );
}
