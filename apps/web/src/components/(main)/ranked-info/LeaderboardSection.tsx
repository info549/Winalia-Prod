'use client';

import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import Image from 'next/image';
import { RANKED_PLAYERS } from '@/data/mocks/mainMocks';
import { childVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function RankedInfoLeaderboardSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Top performers this season</h2>
        <p className="mt-3 text-base text-gray-600">Climb the ranks to earn monthly cash rewards.</p>
      </motion.div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="grid grid-cols-12 gap-3 border-b border-gray-100 bg-gray-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
          <div className="col-span-1">Rank</div>
          <div className="col-span-7">Player</div>
          <div className="col-span-2 text-center">Points</div>
          <div className="col-span-2 text-center">Reward</div>
        </div>
        <div className="divide-y divide-gray-100">
          {RANKED_PLAYERS.slice(0, 5).map((player) => (
            <div key={player.rank} className="grid grid-cols-12 items-center gap-3 px-4 py-4">
              <div className="col-span-1">
                {player.rank <= 3 ? (
                  <Trophy className={`h-5 w-5 ${player.rank === 1 ? 'text-yellow-500' : player.rank === 2 ? 'text-gray-400' : 'text-amber-600'}`} />
                ) : (
                  <span className="text-sm font-semibold text-gray-500">{player.rank}</span>
                )}
              </div>
              <div className="col-span-7 flex items-center gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image src={player.avatar} alt={player.username} fill className="object-cover" />
                </div>
                <span className="font-semibold text-gray-900">{player.username}</span>
              </div>
              <div className="col-span-2 text-center font-semibold text-gray-900">{player.points}</div>
              <div className="col-span-2 text-center">
                <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">{player.reward}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
