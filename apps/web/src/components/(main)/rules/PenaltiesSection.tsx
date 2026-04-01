'use client';

import { motion } from 'framer-motion';
import { PENALTIES } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function PenaltiesSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="bg-white"
    >
      <motion.div variants={childVariants} className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">Violations & Penalties</h2>
        <p className="mt-4 text-base text-gray-600 sm:text-lg">Consequences for breaking Winalia rules.</p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {PENALTIES.map((penalty, index) => {
          const Icon = penalty.icon;
          const colorClasses = {
            yellow: 'from-yellow-500 to-orange-500 text-yellow-600',
            orange: 'from-orange-500 to-red-500 text-orange-600',
            red: 'from-red-500 to-rose-600 text-red-600',
          };
          return (
            <motion.div
              key={penalty.severity}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-md"
            >
              <div className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${colorClasses[penalty.color as keyof typeof colorClasses].split(' ')[0]} ${colorClasses[penalty.color as keyof typeof colorClasses].split(' ')[1]} shadow-lg`}>
                <Icon className="h-8 w-8 text-white" />
              </div>
              <h3 className={`text-xl font-bold ${colorClasses[penalty.color as keyof typeof colorClasses].split(' ')[2]}`}>
                {penalty.severity}
              </h3>
              <p className="text-sm text-gray-600">{penalty.description}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
