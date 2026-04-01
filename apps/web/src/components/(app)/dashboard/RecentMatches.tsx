'use client';

// Future: Implement pagination or infinite scroll when matches > 20.
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type RecentMatch = {
  id: number;
  type: string;
  category?: 'cash' | 'ranked';
  opponent: string;
  result: 'win' | 'loss';
  reward: number;
  date: string;
};

type RecentMatchesProps = {
  matches: RecentMatch[];
  className?: string;
};

export default function RecentMatches({ matches, className }: RecentMatchesProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(25)}
      className={`flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-4 shadow-lg dark:border-white/5 dark:from-[#0d111f] dark:to-[#080c18] sm:p-6 ${className ?? ''}`}
    >
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div className="flex items-center">
          <h2 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">Recent Matches</h2>
        </div>

        <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
          <Link
            href="/profile/matches"
            className="group flex items-center gap-1 text-xs font-medium text-winalia-rose transition-colors hover:text-white sm:gap-1.5 sm:text-sm"
          >
            <span>View all</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={variants.staggerItems(0.07)}
        initial="hidden"
        animate="visible"
        className="flex flex-1 flex-col gap-2.5 sm:gap-3"
      >
        {matches.map((match, index) => (
          <motion.div
            key={match.id}
            variants={variants.cardEntrance}
            whileHover={{
              y: -2,
              x: 2,
              transition: { duration: 0.2 },
            }}
            className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md dark:border-white/5 dark:bg-[#11172b] dark:hover:border-white/10 dark:hover:bg-[#141d35]"
          >
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ring-2 ring-inset sm:h-10 sm:w-10 ${
                  match.result === 'win'
                    ? 'bg-emerald-500/15 text-emerald-600 ring-emerald-500/40 dark:text-emerald-300'
                    : 'bg-rose-500/15 text-rose-600 ring-rose-500/40 dark:text-rose-300'
                }`}
              >
                <span className="text-xs font-bold sm:text-sm">{match.result === 'win' ? 'W' : 'L'}</span>
                {match.result === 'win' && (
                  <motion.span
                    className="absolute inset-0 rounded-full border-2 border-emerald-400/30"
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3 + 0.5,
                    }}
                  />
                )}
              </motion.div>

              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-gray-900 dark:text-white transition-colors duration-300">{match.type}</p>
                  {match.category && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                        match.category === 'cash'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : 'bg-blue-500/15 text-blue-600 dark:text-blue-300'
                      }`}
                    >
                      {match.category}
                    </span>
                  )}
                  {index === 0 && (
                    <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-300">
                      Latest
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 dark:text-slate-400">vs {match.opponent}</p>
              </div>
            </div>

            <div className="text-right">
              <motion.p
                animate={match.result === 'win' ? { y: [0, -2, 0] } : {}}
                transition={{
                  duration: 1,
                  delay: index * 0.5,
                  repeat: match.result === 'win' ? 1 : 0,
                  repeatType: 'reverse',
                }}
                className={`font-semibold ${
                  match.result === 'win' ? 'text-emerald-600 dark:text-emerald-300' : 'text-gray-400 dark:text-slate-500'
                }`}
              >
                {match.result === 'win' ? (
                  match.category === 'ranked' ? (
                    `+${match.reward} Elo`
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <span>+{match.reward.toFixed(2)}</span>
                      <CoinIcon size={18} />
                    </span>
                  )
                ) : (
                  '—'
                )}
              </motion.p>
              <p className="text-xs text-gray-400 dark:text-slate-500">{match.date}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

const CoinIcon = ({ size = 20 }: { size?: number }) => (
  <Image
    src="/Icons & Currencies/PNG/W-Coins-icon.png"
    alt="Winalia coin"
    width={size}
    height={size}
    style={{ width: size, height: size, minWidth: size, minHeight: size }}
    className="inline-block flex-shrink-0 object-contain"
    unoptimized
  />
);
