'use client';

import { motion } from 'framer-motion';
import { ABOUT_STATS } from '@/data/mocks/mainMocks';
import {
  staggerContainer,
  childVariants,
  sectionVariants,
  cardsViewport,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

export function AboutStatsSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-24"
    >
      <div className="relative overflow-hidden rounded-3xl border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-12 text-center shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)] backdrop-blur-xl">
        <motion.h2 variants={childVariants} className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Winalia in numbers
        </motion.h2>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={cardsViewport} className="mt-10 grid gap-6 sm:grid-cols-3">
          {ABOUT_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={childVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group flex flex-col items-center gap-3 rounded-3xl border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/40 to-white px-6 py-8 shadow-[0_18px_45px_-40px_rgba(116,20,255,0.35)] backdrop-blur"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-winalia-violet">
                  {Icon && <Icon className="h-6 w-6" />}
                </span>
                <span className="text-2xl font-semibold text-gray-900 sm:text-3xl">{stat.value}</span>
                <span className="text-sm font-medium text-gray-500 sm:text-base">{stat.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/15 via-transparent to-winalia-rose/15"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          style={{ backgroundSize: '200% 200%' }}
        />
      </div>
    </motion.section>
  );
}
