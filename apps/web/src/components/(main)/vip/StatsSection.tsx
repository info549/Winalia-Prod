'use client';

import { motion } from 'framer-motion';
import { VIP_SOCIAL_STATS } from '@/data/mocks/mainMocks';
import { sectionVariants, childVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function VIPStatsSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="w-full"
    >
      <div className="mx-auto max-w-4xl">
        <div className="grid gap-6 sm:grid-cols-3">
          {VIP_SOCIAL_STATS.map((stat, index) => (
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
      </div>
    </motion.section>
  );
}
