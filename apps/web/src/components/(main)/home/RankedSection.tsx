'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';
import {
  sectionVariants,
  cardVariants,
  sectionViewport,
  cardsViewport,
} from '@/components/shared/AnimationConfig';

const rankedPlayers = [
  { rank: 1, username: 'Tundra', points: 350, reward: 300, avatar: '/Avatars/Legendary/Brady.png' },
  { rank: 2, username: 'Jack', points: 340, reward: 200, avatar: '/Avatars/Legendary/Jake Paul.png' },
  { rank: 3, username: 'Riven', points: 335, reward: 150, avatar: '/Avatars/Legendary/Kendrick Lamar.png' },
  { rank: 4, username: 'Nova', points: 330, reward: 140, avatar: '/Avatars/Legendary/Dicaprio.png' },
  { rank: 5, username: 'Echo', points: 325, reward: 90, avatar: '/Avatars/Legendary/Stark.png' },
];

const winaMatches = [
  { rank: 1, username: 'NovaPulse', earnings: '6,200', matches: 128, avatar: '/Avatars/Legendary/Drake.png' },
  { rank: 2, username: 'EchoBlade', earnings: '5,840', matches: 117, avatar: '/Avatars/Legendary/Messi.png' },
  { rank: 3, username: 'SolarShift', earnings: '5,120', matches: 102, avatar: '/Avatars/Legendary/Eminem.png' },
  { rank: 4, username: 'CrystalArc', earnings: '4,780', matches: 96, avatar: '/Avatars/Legendary/McGregor.png' },
  { rank: 5, username: 'ViperFlux', earnings: '4,220', matches: 88, avatar: '/Avatars/Legendary/Neymar.png' },
];

export function RankedSection() {
  const [activeTab, setActiveTab] = useState<'ranked' | 'cash'>('ranked');
  const isCash = activeTab === 'cash';

  return (
    <section>
      <div className="mx-auto grid w-full gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          whileHover={{ y: -2, transition: { duration: 0.2, ease: 'easeOut' } }}
          className="rounded-4xl border border-purple-100/80 bg-white/95 p-6 shadow-[0_24px_65px_-35px_rgba(116,20,255,0.45)] backdrop-blur lg:justify-self-start lg:pr-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-100 pb-5">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">
                {isCash ? 'WinaMatch' : 'Ranked leaderboard'}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-bold text-gray-900">
                  {isCash ? 'Players with the biggest earnings' : 'Weekly top performers'}
                </h3>
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 via-purple-200 to-rose-100 px-4 py-2 text-sm font-semibold text-purple-700 shadow-inner">
                  {isCash ? 'Over 100,000' : 'Seasonal pool: 1,000'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-2 rounded-full bg-gray-100 p-1 text-sm font-semibold text-gray-600">
            <button
              type="button"
              onClick={() => setActiveTab('ranked')}
              className={`flex-1 rounded-full px-6 py-2 transition-colors ${
                activeTab === 'ranked'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'hover:text-gray-800'
              }`}
            >
              Ranked
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cash')}
              className={`flex-1 rounded-full px-6 py-2 transition-colors ${
                activeTab === 'cash'
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'hover:text-gray-800'
              }`}
            >
              WinaMatch
            </button>
          </div>

          <div className="mt-6 hidden grid-cols-12 gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 sm:grid">
            <div className="col-span-7">Player</div>
            <div className={`col-span-3 ${isCash ? 'text-center' : 'text-center'}`}>{isCash ? 'Earnings' : 'Rewards'}</div>
            <div className={`col-span-2 text-right ${isCash ? '!text-center' : ''}`}>{isCash ? 'Matches' : 'Points'}</div>
          </div>

          <div className="mt-4 space-y-3">
            {isCash
              ? winaMatches.map((player, index) => (
                  <motion.div
                    key={`cash-${player.username}`}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={cardsViewport}
                    custom={index}
                    whileHover={{ y: -4, borderColor: 'rgba(116, 20, 255, 0.28)', boxShadow: '0 20px 45px -30px rgba(116, 20, 255, 0.55)' }}
                    className="grid grid-cols-12 items-center gap-3 rounded-2xl border border-purple-100/60 bg-white/90 px-4 py-4 shadow-[0_18px_45px_-30px_rgba(99,102,241,0.55)] transition-shadow backdrop-blur-sm"
                  >
                    <div className="col-span-1 flex items-center">
                      {player.rank <= 3 ? (
                        <Trophy
                          className={`h-5 w-5 ${
                            player.rank === 1
                              ? 'text-yellow-500'
                              : player.rank === 2
                              ? 'text-gray-400'
                              : 'text-amber-600'
                          }`}
                        />
                      ) : (
                        <span className="text-sm font-semibold text-gray-500">{player.rank}</span>
                      )}
                    </div>

                    <div className="col-span-11 flex items-center gap-3 sm:col-span-6">
                      <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 via-purple-200 to-rose-100 p-[2px] shadow-inner">
                        <Image
                          src={player.avatar}
                          alt={`${player.username} avatar`}
                          width={44}
                          height={44}
                          className="h-full w-full rounded-full object-cover"
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{player.username}</span>
                    </div>

                    <div className="col-span-6 sm:col-span-3 flex w-full justify-center">
                      <div className="inline-flex items-center rounded-full border border-purple-200/80 bg-purple-50/80 px-3 py-1 text-xs font-semibold text-purple-700">
                        {player.earnings}                      </div>
                    </div>

                    <div className="col-span-6 sm:col-span-2">
                      <div className="flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-gray-900">
                        <span>{player.matches}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              : rankedPlayers.map((player) => (
                  <motion.div
                    key={`ranked-${player.rank}`}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={cardsViewport}
                    custom={player.rank - 1}
                    whileHover={{ y: -4, borderColor: 'rgba(116, 20, 255, 0.28)', boxShadow: '0 20px 45px -30px rgba(116, 20, 255, 0.55)' }}
                    className="grid grid-cols-12 items-center gap-3 rounded-2xl border border-purple-100/60 bg-white/90 px-4 py-4 shadow-[0_18px_45px_-30px_rgba(99,102,241,0.55)] transition-shadow backdrop-blur-sm"
                  >
                    <div className="col-span-1 flex items-center">
                      {player.rank <= 3 ? (
                        <Trophy
                          className={`h-5 w-5 ${
                            player.rank === 1
                              ? 'text-yellow-500'
                              : player.rank === 2
                              ? 'text-gray-400'
                              : 'text-amber-600'
                          }`}
                        />
                      ) : (
                        <span className="text-sm font-semibold text-gray-500">{player.rank}</span>
                      )}
                    </div>

                    <div className="col-span-11 flex items-center gap-3 sm:col-span-6">
                      <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 via-purple-200 to-rose-100 p-[2px] shadow-inner">
                        <Image
                          src={player.avatar}
                          alt={`${player.username} avatar`}
                          width={44}
                          height={44}
                          className="h-full w-full rounded-full object-cover"
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{player.username}</span>
                    </div>

                    <div className="col-span-6 sm:col-span-3 flex w-full justify-center">
                      <div className="inline-flex items-center rounded-full border border-purple-200/80 bg-purple-50/80 px-3 py-1 text-xs font-semibold text-purple-700">
                        {player.reward}                      </div>
                    </div>

                    <div className="col-span-6 sm:col-span-2">
                      <div className="flex items-center justify-start gap-1.5 text-sm font-semibold text-gray-900 sm:justify-end">
                        <Star className="h-4 w-4 text-purple-500" />
                        {player.points}
                      </div>
                    </div>
                  </motion.div>
                ))}
          </div>
        </motion.div>

        <div className="space-y-6 text-center lg:text-left lg:justify-self-center lg:self-center lg:max-w-xl lg:pl-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Turn your skill into seasonal rewards
          </h2>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            Compete for free and climb the ranks to earn exclusive seasonal rewards. Winalia makes it easy to turn skill into progress and progress into prizes.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <button className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5">
              Play now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
