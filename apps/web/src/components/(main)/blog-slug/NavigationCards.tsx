'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { staggerContainer, cardVariants, cardsViewport } from '@/components/shared/AnimationConfig';
import type { BlogPost } from '@/data/blogPosts';

interface NavigationCardsProps {
  previous: BlogPost | null;
  next: BlogPost | null;
}

export function BlogNavigationCards({ previous, next }: NavigationCardsProps) {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={cardsViewport}
      className="grid gap-4 sm:grid-cols-2"
    >
      {previous && (
        <motion.div 
          variants={cardVariants}
          custom={0}
        >
          <Link
            href={`/blog/${previous.slug}`}
            className="group relative overflow-hidden rounded-3xl border border-purple-100/80 bg-white p-6 text-left shadow-[0_18px_45px_-40px_rgba(116,20,255,0.35)] transition-all hover:-translate-y-4 hover:shadow-lg block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-50/0 via-purple-50/0 to-purple-50/80 opacity-0 transition-opacity group-hover:opacity-100"></div>
            <div className="relative z-10 flex items-center gap-2">
              <ArrowLeft className="h-4 w-4 text-purple-500 transition-transform group-hover:-translate-x-1" />
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">Previous</span>
            </div>
            <p className="relative z-10 mt-3 text-base font-semibold text-gray-900 group-hover:text-winalia-violet transition-colors">{previous.title}</p>
            <div className="relative z-10 mt-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-purple-100 to-purple-200/80 px-2 py-0.5 text-[10px] font-medium text-purple-700">
                {previous.category}
              </span>
              <span className="text-xs text-gray-500">{previous.readTime}</span>
            </div>
          </Link>
        </motion.div>
      )}
      {next && (
        <motion.div 
          variants={cardVariants}
          custom={1}
        >
          <Link
            href={`/blog/${next.slug}`}
            className="group relative overflow-hidden rounded-3xl border border-purple-100/80 bg-white p-6 text-left shadow-[0_18px_45px_-40px_rgba(116,20,255,0.35)] transition-all hover:-translate-y-4 hover:shadow-lg block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-50/80 via-purple-50/0 to-purple-50/0 opacity-0 transition-opacity group-hover:opacity-100"></div>
            <div className="relative z-10 flex items-center justify-end gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">Next</span>
              <ArrowRight className="h-4 w-4 text-purple-500 transition-transform group-hover:translate-x-1" />
            </div>
            <p className="relative z-10 mt-3 text-base font-semibold text-gray-900 group-hover:text-winalia-violet transition-colors">{next.title}</p>
            <div className="relative z-10 mt-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-purple-100 to-purple-200/80 px-2 py-0.5 text-[10px] font-medium text-purple-700">
                {next.category}
              </span>
              <span className="text-xs text-gray-500">{next.readTime}</span>
            </div>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
