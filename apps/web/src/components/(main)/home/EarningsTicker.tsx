'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  sectionVariants,
  childVariants,
  standardViewport,
} from '@/components/shared/AnimationConfig';

const recentWinnersRowA = [
  {
    name: 'NovaPulse',
    avatar: '/Avatars/Legendary/Drake.png',
    amount: '5',
    mode: 'WinaMatch - 1v1',
    ago: '2 mins ago',
  },
  {
    name: 'EchoBlade',
    avatar: '/Avatars/Legendary/Messi.png',
    amount: '3',
    mode: 'WinaMatch - 2v2',
    ago: '4 mins ago',
  },
  {
    name: 'SolarShift',
    avatar: '/Avatars/Legendary/Eminem.png',
    amount: '8',
    mode: 'WinaMatch - 3v3',
    ago: '7 mins ago',
  },
];

const recentWinnersRowB = [
  {
    name: 'CrystalArc',
    avatar: '/Avatars/Legendary/McGregor.png',
    amount: '2',
    mode: 'WinaMatch - 4v4',
    ago: '9 mins ago',
  },
  {
    name: 'ViperFlux',
    avatar: '/Avatars/Legendary/Neymar.png',
    amount: '6',
    mode: 'WinaMatch - 5v5',
    ago: '12 mins ago',
  },
  {
    name: 'PixelLynx',
    avatar: '/Avatars/Legendary/LebronJames.png',
    amount: '4',
    mode: 'WinaMatch - 6v6',
    ago: '15 mins ago',
  },
];

export function EarningsTicker() {

  return (
    <section>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={standardViewport}
        className="relative overflow-hidden rounded-[32px] border border-gray-200 bg-white/95 p-8 shadow-xl backdrop-blur"
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-br from-winalia-violet/25 via-winalia-rose/10 to-transparent blur-3xl"
          animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-gradient-to-tr from-winalia-rose/25 via-winalia-violet/10 to-transparent blur-3xl"
          animate={{ opacity: [0.3, 0.65, 0.3], scale: [1.05, 0.95, 1.05] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-winalia-violet/10 via-transparent to-winalia-rose/10"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{ backgroundSize: '200% 200%' }}
        />

        <motion.div
          variants={childVariants}
          custom={0}
          className="relative z-10 text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Players are earning money right now
          </h2>
        </motion.div>

        <div className="relative z-10 space-y-4 overflow-hidden">
          <motion.div
            className="flex gap-3"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...recentWinnersRowA, ...recentWinnersRowA, ...recentWinnersRowA].map((winner, index) => (
              <div
                key={`row-a-${index}`}
                className="flex min-w-[320px] items-center gap-3 rounded-2xl border border-gray-200 bg-white/90 px-5 py-4 shadow-sm"
              >
                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-gray-200 bg-white">
                  <Image src={winner.avatar} alt={winner.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">{winner.name}</span>
                    <span className="text-xs text-gray-400">{winner.ago}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">{winner.mode}</span>
                  <span className="inline-flex w-max items-center rounded-full bg-gradient-to-r from-winalia-violet/10 via-winalia-rose/10 to-winalia-violet/10 px-3 py-1 text-xs font-semibold text-winalia-violet">
                    {winner.amount}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="flex gap-3"
            animate={{ x: [-1000, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...recentWinnersRowB, ...recentWinnersRowB, ...recentWinnersRowB].map((winner, index) => (
              <div
                key={`row-b-${index}`}
                className="flex min-w-[320px] items-center gap-3 rounded-2xl border border-gray-200 bg-white/90 px-5 py-4 shadow-sm"
              >
                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-gray-200 bg-white">
                  <Image src={winner.avatar} alt={winner.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">{winner.name}</span>
                    <span className="text-xs text-gray-400">{winner.ago}</span>
                  </div>
                  <span className="text-xs font-medium text-gray-500">{winner.mode}</span>
                  <span className="inline-flex w-max items-center rounded-full bg-gradient-to-r from-winalia-violet/10 via-winalia-rose/10 to-winalia-violet/10 px-3 py-1 text-xs font-semibold text-winalia-violet">
                    {winner.amount}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
