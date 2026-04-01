'use client';

import { motion } from 'framer-motion';
import { childVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

const rankedStats = [
  { value: '100%', label: 'Free to play' },
  { value: '1,000', label: 'Monthly prize pool' },
  { value: '10', label: 'Top players rewarded' },
];

export function RankedInfoStatsSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Why players love Ranked</h2>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-3">
        {rankedStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={childVariants}
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm"
          >
            <p className="text-3xl font-bold text-purple-600">{stat.value}</p>
            <p className="mt-2 text-sm text-gray-600">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
