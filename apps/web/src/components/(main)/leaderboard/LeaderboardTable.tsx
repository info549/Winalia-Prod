'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy } from 'lucide-react';
import Image from 'next/image';
import { CASH_MATCHES_LEADERBOARD, RANKED_LEADERBOARD } from '@/data/mocks/mainMocks';
import { sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

const rowVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.08, ease: 'easeOut' },
  }),
} as const;

type LeaderboardCategory = 'WinaMatch' | 'Ranked';

export function LeaderboardTableSection() {
  const [activeTab, setActiveTab] = useState<LeaderboardCategory>('WinaMatch');

  const currentLeaderboard = activeTab === 'WinaMatch' ? CASH_MATCHES_LEADERBOARD : RANKED_LEADERBOARD;
  const earningsLabel = activeTab === 'WinaMatch' ? 'Earnings' : 'Rewards';
  const isCash = activeTab === 'WinaMatch';

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div className="rounded-4xl border border-purple-100/80 bg-white/95 p-6 shadow-[0_24px_65px_-35px_rgba(116,20,255,0.45)] backdrop-blur">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-5">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-extrabold text-gray-900">{isCash ? 'Top Earners' : 'Top Performers'}</h3>
          </div>
        </div>

        <div className="mt-6 flex gap-2 rounded-full bg-gray-100 p-1 text-sm font-semibold text-gray-600">
          <button
            type="button"
            onClick={() => setActiveTab('WinaMatch')}
            className={`flex-1 rounded-full px-6 py-2 transition-colors ${activeTab === 'WinaMatch' ? 'bg-white text-purple-600 shadow-sm' : 'hover:text-gray-800'}`}
          >
            WinaMatch
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('Ranked')}
            className={`flex-1 rounded-full px-6 py-2 transition-colors ${activeTab === 'Ranked' ? 'bg-white text-purple-600 shadow-sm' : 'hover:text-gray-800'}`}
          >
            Ranked
          </button>
        </div>

        <div className="mt-6 hidden grid-cols-12 gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 sm:grid">
          <div className="col-span-7">Player</div>
          <div className="col-span-3 text-center">{earningsLabel}</div>
          <div className="col-span-2 text-center">Matches</div>
        </div>

        <div className="mt-4 space-y-3">
          <AnimatePresence mode="wait">
            {currentLeaderboard.map((entry, index) => (
              <motion.div
                key={`${activeTab}-${entry.rank}`}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: 24 }}
                custom={index}
                whileHover={{ y: -4, borderColor: 'rgba(116, 20, 255, 0.28)' }}
                className="grid grid-cols-12 items-center gap-3 rounded-2xl border border-purple-100/60 bg-white/90 px-4 py-4 shadow-sm transition-shadow backdrop-blur-sm"
              >
                <div className="col-span-1 flex items-center">
                  {entry.rank <= 3 ? (
                    <Trophy className={`h-5 w-5 ${entry.rank === 1 ? 'text-yellow-500' : entry.rank === 2 ? 'text-gray-400' : 'text-amber-600'}`} />
                  ) : (
                    <span className="text-sm font-semibold text-gray-500">{entry.rank}</span>
                  )}
                </div>
                <div className="col-span-11 flex items-center gap-3 sm:col-span-6">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 via-purple-200 to-rose-100 p-[2px] shadow-inner">
                    <Image src={entry.avatar} alt={`${entry.player} avatar`} width={44} height={44} className="h-full w-full rounded-full object-cover" />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{entry.player}</span>
                </div>
                <div className="col-span-6 sm:col-span-3 flex w-full justify-center">
                  <span className="inline-flex items-center rounded-full border border-purple-200/80 bg-purple-50/80 px-3 py-1 text-xs font-semibold text-purple-700">{entry.earnings}</span>
                </div>
                <div className="col-span-6 sm:col-span-2 flex w-full items-center justify-center text-sm font-semibold text-gray-900">{entry.matches}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.section>
  );
}
