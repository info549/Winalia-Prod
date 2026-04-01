'use client';

import { motion } from 'framer-motion';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { heroVariants, heroViewport } from '@/components/shared/AnimationConfig';

export function HowToPlayHeroSection() {
  return (
    <motion.section
      variants={heroVariants}
      initial="hidden"
      whileInView="visible"
      viewport={heroViewport}
      className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-8 sm:p-12 shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)]"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/10 via-transparent to-winalia-rose/10"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundSize: '200% 200%' }}
      />
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 px-4 text-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
            Turn your skills into real rewards.
          </h1>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            Play Ranked for free or access WinaMatch. Compete instantly, earn real money, W-Coins, and exclusive rewards in minutes.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <AnimatedGradientButton href="/signup">
              Get started
            </AnimatedGradientButton>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
