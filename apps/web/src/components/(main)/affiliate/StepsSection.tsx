'use client';

import { motion } from 'framer-motion';
import { AFFILIATE_STEPS } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function AffiliateStepsSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center space-y-3">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 via-purple-200 to-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-purple-700">
          How it works
        </div>
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">3 simple steps to earn together</h2>
        <p className="text-base text-gray-600 sm:text-lg">Invite, activate, reward — repeat as many times as you want.</p>
      </motion.div>
      <motion.div variants={childVariants} className="grid gap-6 md:grid-cols-3">
        {AFFILIATE_STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-winalia-violet to-winalia-rose text-white">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{step.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
