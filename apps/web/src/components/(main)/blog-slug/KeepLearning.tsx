'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function BlogKeepLearning() {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="relative overflow-hidden rounded-3xl border border-purple-100/80 bg-gradient-to-br from-purple-50/50 via-white to-rose-50/30 p-8 text-gray-900 shadow-[0_18px_45px_-40px_rgba(116,20,255,0.35)] sm:p-10"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/5 via-transparent to-winalia-rose/5"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
        style={{ backgroundSize: '200% 200%', willChange: 'background-position, opacity' }}
      />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">More stories from Winalia</h2>
          <p className="mt-2 text-base text-gray-600">Discover more gaming insights and strategies from our experts.</p>
        </div>
        <AnimatedGradientButton href="/blog" size="sm">
          <span className="flex items-center gap-2">Explore the newsroom <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
        </AnimatedGradientButton>
      </div>
    </motion.div>
  );
}
