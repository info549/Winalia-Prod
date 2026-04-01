'use client';

import { motion } from 'framer-motion';
import ProtectedLink from '@/components/shared/ProtectedLink';
import { sectionVariants, cardVariants, sectionViewport, cardsViewport } from '@/components/shared/AnimationConfig';

export function ComparisonSection() {
  return (
    <section>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-8"
      >
        <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          One platform, two ways to compete
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={cardsViewport}
            custom={0}
            className="rounded-3xl border border-purple-100/80 bg-white/95 p-8 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)] backdrop-blur"
          >
            <h3 className="mb-4 text-2xl font-bold text-gray-900">
              Get rewarded for every match
            </h3>
            <p className="mb-6 text-base leading-relaxed text-gray-600">
              Create or join WinaMatches, choose your format, face your opponent, and get rewarded instantly.
            </p>
            <ProtectedLink href="/winamatch" size="sm">
              Get started
            </ProtectedLink>
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={cardsViewport}
            custom={1}
            className="rounded-3xl border border-purple-100/80 bg-white/95 p-8 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)] backdrop-blur"
          >
            <h3 className="mb-4 text-2xl font-bold text-gray-900">
              Rewards for every level
            </h3>
            <p className="mb-6 text-base leading-relaxed text-gray-600">
              Play for free, climb the rankings, and unlock exclusive seasonal rewards. Your skill drives your progress and the rewards you earn.
            </p>
            <ProtectedLink href="/ranked" size="sm">
              Play now
            </ProtectedLink>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
