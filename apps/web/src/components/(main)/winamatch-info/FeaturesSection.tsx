'use client';

import { motion } from 'framer-motion';
import { CASH_MATCHES_FEATURES } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function WinaMatchFeaturesSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Why WinaMatch?</h2>
        <p className="mt-3 text-base text-gray-600">Fast, fair, and rewarding.</p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CASH_MATCHES_FEATURES.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-lg">
                {Icon && <Icon className="h-7 w-7" />}
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
