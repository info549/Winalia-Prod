'use client';

// Future: Implement pagination or infinite scroll when achievements > 20.
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Trophy } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type AchievementItem = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  progress: number;
  total: number;
};

type AchievementsSectionProps = {
  achievements: AchievementItem[];
};

export default function AchievementsSection({ achievements }: AchievementsSectionProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(30)}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-4 shadow-lg dark:border-white/5 dark:from-[#0d111f] dark:to-[#080c18] sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div className="flex items-center">
          <h2 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">Achievements</h2>
        </div>

        <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
          <Link
            href="/achievements"
            className="group flex items-center gap-1 text-xs font-medium text-winalia-rose transition-colors hover:text-white sm:gap-1.5 sm:text-sm"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={variants.staggerItems(0.1)}
        initial="hidden"
        animate="visible"
        className="space-y-3 sm:space-y-4"
      >
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            variants={variants.cardEntrance}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 },
            }}
            className="group overflow-hidden rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md dark:border-white/5 dark:bg-[#11172b] dark:hover:border-white/10 dark:hover:bg-[#141d35] sm:rounded-2xl sm:p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ring-1 ring-inset sm:h-10 sm:w-10 ${
                    achievement.completed
                      ? 'bg-emerald-500/20 text-emerald-600 ring-emerald-500/30 dark:text-emerald-300'
                      : 'bg-gray-100 text-gray-400 ring-gray-200 dark:bg-white/10 dark:text-slate-400 dark:ring-white/10'
                  }`}
                >
                  <Trophy className="h-4 w-4 sm:h-5 sm:w-5" />
                  {achievement.completed && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-emerald-400/30"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    />
                  )}
                </motion.div>

                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900 dark:text-white transition-colors duration-300">
                      {achievement.title}
                    </p>
                    {achievement.completed && (
                      <motion.div
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 10,
                          delay: 1 + index * 0.2,
                        }}
                        className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-300"
                      >
                        COMPLETED
                      </motion.div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">{achievement.description}</p>
                </div>
              </div>

              <div className="text-right text-xs">
                <motion.span
                  animate={achievement.completed ? { scale: [1, 1.2, 1] } : {}}
                  transition={{
                    duration: 0.5,
                    repeat: achievement.completed ? 1 : 0,
                    delay: achievement.completed ? 0.8 + index * 0.3 : 0,
                  }}
                  className={
                    achievement.completed
                      ? 'font-bold text-emerald-600 dark:text-emerald-300'
                      : 'text-gray-400 dark:text-slate-500'
                  }
                >
                  {achievement.progress}/{achievement.total}
                </motion.span>
              </div>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-100 ring-1 ring-inset ring-gray-200 dark:bg-white/5 dark:ring-white/10">
              <motion.div
                role="progressbar"
                aria-valuenow={achievement.progress}
                aria-valuemin={0}
                aria-valuemax={achievement.total}
                aria-label={`${achievement.title} progress`}
                initial={{ width: 0 }}
                animate={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                transition={{
                  duration: 1.5,
                  delay: 0.4 + index * 0.2,
                  ease: 'easeOut',
                }}
                className="h-full rounded-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-amber-400"
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
