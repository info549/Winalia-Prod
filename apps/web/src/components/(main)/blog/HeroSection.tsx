'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { heroVariants, heroViewport } from '@/components/shared/AnimationConfig';

export function BlogHeroSection() {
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
      
      <div className="absolute top-1/4 right-1/4 h-32 w-32 rounded-full bg-purple-100/30 blur-3xl"></div>
      <div className="absolute bottom-1/3 left-1/4 h-24 w-24 rounded-full bg-pink-100/30 blur-3xl"></div>
      
      <div className="text-center">
        <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl md:text-6xl">
          Insights and strategies for competitive players
        </h1>
        <p className="mt-4 mx-auto max-w-2xl text-base text-gray-600 sm:text-lg">
          Discover the latest gaming trends, pro techniques, and platform updates to stay ahead of the competition.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <AnimatedGradientButton href="/blog/fortnite-midgame-breakdown">
            <span className="flex items-center gap-2">Read featured article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </AnimatedGradientButton>
        </div>
      </div>
    </motion.section>
  );
}
