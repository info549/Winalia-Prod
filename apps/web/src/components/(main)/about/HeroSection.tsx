'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ABOUT_REWARD_ENTRIES } from '@/data/mocks/mainMocks';
import {
  fadeUp,
  staggerContainer,
  childVariants,
  heroVariants,
  heroViewport,
} from '@/components/shared/AnimationConfig';

export function AboutHeroSection() {
  return (
    <motion.section
      variants={heroVariants}
      initial="hidden"
      whileInView="visible"
      viewport={heroViewport}
      className="relative mx-auto max-w-6xl px-6 pb-24 pt-24"
    >
      <div className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-12 text-center shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)] backdrop-blur-xl">
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/20 via-transparent to-winalia-rose/20"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
          style={{ backgroundSize: '200% 200%' }}
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-12 -z-20 h-44 w-44 rounded-full bg-gradient-to-br from-winalia-rose/35 via-transparent to-winalia-violet/25 blur-2xl"
          animate={{ y: [-12, 12, -12], opacity: [0.35, 0.65, 0.35], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 -z-20 h-52 w-52 rounded-full bg-gradient-to-br from-winalia-violet/30 via-transparent to-winalia-rose/30 blur-3xl"
          animate={{ y: [10, -6, 10], opacity: [0.3, 0.6, 0.3], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <motion.h1 variants={childVariants} className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
            Making esports accessible to everyone
          </motion.h1>
          <motion.p variants={childVariants} className="text-lg leading-relaxed text-gray-600 sm:text-xl">
            Winalia is an esports platform on a mission to reward every match you play.
          </motion.p>
          <motion.div
            variants={childVariants}
            className="h-1 w-24 rounded-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-winalia-violet"
          />
        </div>

        <motion.div variants={fadeUp} className="mt-12 flex flex-col gap-6">
          <motion.h2 variants={childVariants} className="text-base font-semibold text-gray-900 sm:text-lg">
            We're proud that players are earning rewards right now
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex snap-x gap-4 overflow-x-auto px-1 sm:grid sm:grid-cols-4 sm:gap-5"
          >
            {ABOUT_REWARD_ENTRIES.map((entry, index) => (
              <motion.div
                key={`${entry.avatar}-${index}`}
                variants={childVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group flex min-w-[140px] snap-center flex-col items-center gap-4 rounded-3xl border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/40 to-white px-6 py-6 shadow-[0_18px_45px_-40px_rgba(116,20,255,0.35)] backdrop-blur"
              >
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-gray-200 bg-white p-[3px] shadow-sm">
                  <div className="absolute inset-0 rounded-xl bg-white" />
                  <Image src={entry.avatar} alt="Recent winner avatar" fill className="rounded-xl object-cover" />
                </div>
                <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-semibold text-gray-900 shadow-sm">
                  {entry.amount}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
