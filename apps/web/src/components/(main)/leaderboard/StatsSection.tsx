'use client';

import { motion } from 'framer-motion';
import { LEADERBOARD_STATS } from '@/data/mocks/mainMocks';
import { childVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function LeaderboardStatsSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="grid gap-4 sm:grid-cols-3 justify-items-center"
    >
      {LEADERBOARD_STATS.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={childVariants}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="w-full max-w-xs rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm transition-shadow"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet to-winalia-rose text-white">
                {Icon && <Icon className="h-6 w-6" />}
              </div>
              <div>
                <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.section>
  );
}
