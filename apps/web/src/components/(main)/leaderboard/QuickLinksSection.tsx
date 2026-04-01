'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { LEADERBOARD_QUICK_LINKS } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function LeaderboardQuickLinksSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-8"
    >
      <motion.div variants={childVariants} className="space-y-6 text-center">
        <motion.div variants={childVariants} className="text-center">
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Choose how you want to compete</h2>
          <p className="mt-2 text-sm text-gray-600">Create instant cash challenges or grind the ranked ladder for seasonal prizes.</p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {LEADERBOARD_QUICK_LINKS.map((cta, index) => {
            const Icon = cta.icon;
            return (
              <motion.div
                key={cta.title}
                variants={cardVariants}
                custom={index}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <Link
                  href={cta.href}
                  className="group block rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-sm"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{cta.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{cta.description}</p>
                  <span className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-2 text-sm font-semibold text-white">
                    {cta.cta}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.section>
  );
}
