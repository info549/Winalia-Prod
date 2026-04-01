'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';
import type { BlogPost } from '@/data/blogPosts';

interface ArticleContentProps {
  post: BlogPost;
}

export function BlogArticleContent({ post }: ArticleContentProps) {
  return (
    <motion.article
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-8 rounded-3xl border border-purple-100/80 bg-gradient-to-br from-white via-white to-purple-50/10 p-8 sm:p-10 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)]"
    >
      <div className="relative">
        <div className="absolute -top-14 -left-10 h-40 w-40 rounded-full bg-gradient-to-r from-winalia-violet/5 to-winalia-rose/5 blur-3xl" />
        <div className="absolute -bottom-14 -right-10 h-40 w-40 rounded-full bg-gradient-to-r from-winalia-rose/5 to-winalia-violet/5 blur-3xl" />
        
        <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-purple-600 prose-a:no-underline hover:prose-a:underline relative z-10">
          {post.content && post.content.length > 0 ? (
            post.content.map((paragraph, index) => {
              if (index === 0) {
                return (
                  <p key={paragraph.slice(0, 20)} className="text-lg sm:text-xl font-medium leading-relaxed text-gray-800">
                    {paragraph}
                  </p>
                );
              }
              return (
                <p key={paragraph.slice(0, 20)} className="text-base sm:text-lg leading-relaxed text-gray-700">
                  {paragraph}
                </p>
              );
            })
          ) : (
            <>
              <p className="text-lg sm:text-xl font-medium leading-relaxed text-gray-800">
                Crossover events between shooters, sports sims, and music labels are already booking half of next year&rsquo;s stage calendar. Prize pools are increasing, but formats are becoming more tied to audience milestones.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                Teams that package their own audience data—average watch time, overlap with sponsor demographics—win invites faster than teams with pure leaderboard clout.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                Start documenting media kits now. Event organizers will expect ready-made decks, highlight reels, and community activations attached to every application.
              </p>
            </>
          )}
        </div>
        
        <div className="mt-10 flex flex-wrap items-center justify-between border-t border-purple-100/50 pt-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-gray-700">Share this article:</span>
            <div className="flex gap-2">
              <button className="rounded-full bg-purple-50 p-2 text-purple-600 transition-all hover:-translate-y-1 hover:bg-purple-100 hover:shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </button>
              <button className="rounded-full bg-purple-50 p-2 text-purple-600 transition-all hover:-translate-y-1 hover:bg-purple-100 hover:shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </button>
              <button className="rounded-full bg-purple-50 p-2 text-purple-600 transition-all hover:-translate-y-1 hover:bg-purple-100 hover:shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </button>
            </div>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition-colors hover:text-winalia-violet">
            More articles
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
