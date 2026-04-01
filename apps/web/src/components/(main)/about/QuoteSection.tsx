'use client';

import { motion } from 'framer-motion';
import {
  childVariants,
  sectionVariants,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

export function AboutQuoteSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="relative mx-auto max-w-4xl px-6 pb-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-12 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)] backdrop-blur-xl">
        <motion.span
          aria-hidden="true"
          className="absolute -top-14 left-10 h-28 w-28 rounded-full bg-gradient-to-br from-winalia-rose/40 via-transparent to-winalia-violet/25 blur-2xl"
          animate={{ opacity: [0.45, 0.75, 0.45], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-16 right-12 h-40 w-40 rounded-full bg-gradient-to-br from-winalia-violet/35 via-transparent to-winalia-rose/30 blur-3xl"
          animate={{ opacity: [0.35, 0.6, 0.35], scale: [0.9, 1.05, 0.9] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.p variants={childVariants} className="text-2xl font-semibold leading-relaxed text-gray-900 sm:text-3xl">
          "At Winalia, we believe every game you play reveals your potential and rewards your performance."
        </motion.p>
        <motion.div variants={childVariants} className="mt-8 flex flex-col gap-1 text-left text-gray-900">
          <span className="text-base font-semibold">Tom Cassetto</span>
          <span className="text-sm font-medium text-gray-600">Co-Founder</span>
        </motion.div>
      </div>
    </motion.section>
  );
}
