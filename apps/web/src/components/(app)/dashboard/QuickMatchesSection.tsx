'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { FavoriteMatch } from '@/lib/(app)/winamatch/service';

const quickMatches = [
  {
    id: 'qm-1',
    teamSize: '1v1',
    type: 'Realistic',
    entryFee: 12,
    prize: 24,
    region: 'EU',
    platform: 'Console',
    firstTo: '5+2',
    status: 'Open',
    players: '5 / 8',
    timeLeft: '03:21',
  },
  {
    id: 'qm-2',
    teamSize: '2v2',
    type: 'Boxfight',
    entryFee: 24,
    prize: 48,
    region: 'NAE',
    platform: 'PC',
    firstTo: '3+2',
    status: 'Open',
    players: '4 / 6',
    timeLeft: '01:42',
  },
  {
    id: 'qm-3',
    teamSize: '3v3',
    type: 'Zone Wars',
    entryFee: 36,
    prize: 72,
    region: 'EU',
    platform: 'Console',
    firstTo: '7+3',
    status: 'Open',
    players: '6 / 9',
    timeLeft: 'Live',
  },
];

type QuickMatchesSectionProps = {
  favoriteMatches?: FavoriteMatch[];
};

export default function QuickMatchesSection({ favoriteMatches = [] }: QuickMatchesSectionProps) {
  const variants = useAccessibleVariants();
  
  // Use favorite matches if available, otherwise fall back to mock data
  const matchesToDisplay = favoriteMatches.length > 0 ? favoriteMatches : quickMatches;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(25)}
      className="overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-4 shadow-lg dark:border-white/5 dark:from-[#0d111f] dark:to-[#080c18] sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div className="flex items-center">
          <h2 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">Your Favorites Matches</h2>
        </div>
        <Link
          href="/winamatch"
          className="text-xs font-medium text-winalia-rose transition-colors hover:text-winalia-violet dark:hover:text-white sm:text-sm"
        >
          Manage
        </Link>
      </div>

      <motion.div
        variants={variants.staggerItems(0.08)}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {matchesToDisplay.map((match) => (
          <motion.div
            key={match.id}
            variants={variants.cardEntrance}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:border-winalia-violet/30 hover:shadow-xl hover:shadow-winalia-violet/10 dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
          >
            <div className="px-5 py-4">
              <h3 className="mb-4 text-base font-bold text-gray-900 dark:text-white">
                {match.teamSize} {match.type}
              </h3>

              <div className="mb-4 grid grid-cols-3 gap-3 text-center">
                <div className="flex flex-col items-center">
                  <span className="mb-1 block text-xs font-medium text-gray-500 dark:text-white/50">Region</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{match.region}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="mb-1 block text-xs font-medium text-gray-500 dark:text-white/50">First To</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{match.firstTo}</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="mb-1 block text-xs font-medium text-gray-500 dark:text-white/50">Platform</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{match.platform}</span>
                </div>
              </div>

              <div className="mb-5 grid grid-cols-2 gap-8 text-center">
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Entry</span>
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="text-base font-bold text-gray-900 dark:text-white">{match.entryFee.toFixed(2)}</span>
                    <CoinIcon size={18} />
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Prize</span>
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">
                      {match.prize.toFixed(2)}
                    </span>
                    <CoinIcon size={18} />
                  </div>
                </div>
              </div>

              <Link href="/winamatch" className="block w-full">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-3.5 text-base font-bold text-white shadow-lg hover:shadow-xl hover:shadow-winalia-rose/40 transition-all"
                >
                  Create Now
                </motion.button>
              </Link>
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
