'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProtectedLink from '@/components/shared/ProtectedLink';
import { heroVariants, heroViewport } from '@/components/shared/AnimationConfig';

export function WinaMatchHeroSection() {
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
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Challenge players, win cash prizes instantly
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
          Create or join matches with real money stakes. Win and get paid instantly to your Winalia wallet.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ProtectedLink href="/winamatch">
            <span className="flex items-center gap-2">
              Create a match <ArrowRight className="h-5 w-5" />
            </span>
          </ProtectedLink>
        </div>
      </div>
    </motion.section>
  );
}
