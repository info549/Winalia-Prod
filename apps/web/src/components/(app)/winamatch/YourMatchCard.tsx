'use client';

import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import WCoinIcon from '@/components/shared/WCoinIcon';

interface YourMatchCardProps {
  match: {
    id: number;
    type: string;
    region: string;
    teamSize: string;
    firstTo: string;
    platform: string;
    entryFee: number;
    prize: number;
    status: string;
  };
}

const getMatchTypeStyle = (type: string) => {
  switch (type.toLowerCase()) {
    case 'zone wars':
      return { image: '/Zone Wars.png', bgColor: 'bg-blue-500/10', textColor: 'text-blue-400' };
    case 'realistic':
      return { image: '/Realistic.png', bgColor: 'bg-emerald-500/10', textColor: 'text-emerald-400' };
    case 'zb realistic':
      return { image: '/Realistic Zero Build.png', bgColor: 'bg-emerald-500/10', textColor: 'text-emerald-400' };
    case 'box fight':
    case 'boxfight':
      return { image: '/Boxfight.png', bgColor: 'bg-orange-500/10', textColor: 'text-orange-400' };
    case 'zb boxfight':
      return { image: '/Boxfight Zero Build.png', bgColor: 'bg-orange-500/10', textColor: 'text-orange-400' };
    case 'build fight':
      return { image: '/Build Fight.png', bgColor: 'bg-purple-500/10', textColor: 'text-purple-400' };
    case 'piece control':
      return { image: '/Piece Control.png', bgColor: 'bg-indigo-500/10', textColor: 'text-indigo-400' };
    case 'kill race':
      return { image: '/Kill Race.png', bgColor: 'bg-red-500/10', textColor: 'text-red-400' };
    default:
      return { image: null, bgColor: 'bg-winalia-violet/10', textColor: 'text-winalia-violet' };
  }
};

export default function YourMatchCard({ match }: YourMatchCardProps) {
  const variants = useAccessibleVariants();
  const typeStyle = getMatchTypeStyle(match.type);
  const statusLabel = match.status === 'full' ? 'In Progress' : 'Waiting';
  const statusStyles =
    match.status === 'full'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
      : 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300';

  return (
    <motion.div
      variants={variants.cardEntrance}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:border-winalia-violet/30 hover:shadow-xl hover:shadow-winalia-violet/5 dark:border-white/5 dark:bg-gradient-to-b dark:from-[#13182b] dark:to-[#0b0f1f]"
    >
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl ${typeStyle.bgColor}`}>
            {typeStyle.image ? (
              <img src={typeStyle.image} alt={match.type} className="h-6 w-6 object-contain" />
            ) : (
              <Gamepad2 className={`h-5 w-5 ${typeStyle.textColor}`} />
            )}
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              {match.teamSize} {match.type}
            </h3>
            <p className="text-xs text-gray-500 dark:text-white/50">
              Region {match.region} • {match.platform}
            </p>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles}`}>{statusLabel}</span>
      </div>

      <div className="space-y-4 px-5 py-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-center dark:border-white/10 dark:bg-white/5">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-white/40">Entry</span>
            <p className="mt-1 text-sm font-bold text-emerald-600 dark:text-emerald-400">
              {match.entryFee === 0 ? 'Free' : <span className="inline-flex items-center gap-0.5">{match.entryFee.toFixed(2)}<WCoinIcon size={18} /></span>}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-center dark:border-white/10 dark:bg-white/5">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-white/40">Prize</span>
            <p className="mt-1 text-sm font-bold text-amber-600 dark:text-amber-400">
              {match.prize === 0 ? '—' : <span className="inline-flex items-center gap-0.5">{match.prize.toFixed(2)}<WCoinIcon size={18} /></span>}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-center dark:border-white/10 dark:bg-white/5">
            <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-white/40">First To</span>
            <p className="mt-1 text-sm font-bold text-gray-900 dark:text-white">{match.firstTo}</p>
          </div>
        </div>

        <div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-center text-sm font-semibold text-gray-700 transition-all hover:bg-gray-100 hover:text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
          >
            View match
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
