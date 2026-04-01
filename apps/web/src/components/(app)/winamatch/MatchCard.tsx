'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Gamepad2 } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import SnipeModal from './SnipeModal';

interface MatchCardProps {
  match: {
    id: number;
    type: string;
    region: string;
    teamSize: string;
    firstTo: string;
    platform: string;
    entryFee: number;
    prize: number;
    timeLeft: number;
    playersJoined: number;
    maxPlayers: number;
    host: string;
    status: string;
  };
  onJoin: (id: number) => void;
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

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  return `${mins}m`;
};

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

export default function MatchCard({ match, onJoin }: MatchCardProps) {
  const variants = useAccessibleVariants();
  const [timeLeft, setTimeLeft] = useState(match.timeLeft);
  const [showSnipeModal, setShowSnipeModal] = useState(false);
  const typeStyle = getMatchTypeStyle(match.type);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const isFull = match.status === 'full';
  const isFree = match.entryFee === 0;

  return (
    <>
      <motion.div
        variants={variants.cardEntrance}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:border-winalia-violet/30 hover:shadow-xl hover:shadow-winalia-violet/5 dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
      >
        {/* Header */}
        <div className="border-b border-gray-200 px-5 py-4 dark:border-white/5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              {match.teamSize} {match.type}
            </h3>

            <div className="flex items-center gap-2">
              {/* Snipe Token */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowSnipeModal(true);
                }}
                className="flex-shrink-0 transition-all hover:scale-110 hover:opacity-80 active:scale-95"
                aria-label="View match details"
              >
                <Image
                  src="/images/snipe-icon.png"
                  alt="View match details"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </button>

              {/* Timer Badge */}
              <div className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-white/10">
                <span className="text-sm font-bold text-gray-900 dark:text-white">{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Match Details */}
        <div className="space-y-4 px-5 py-4">
          {/* Region, First To, Platform */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Region</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{match.region}</span>
            </div>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">First To</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{match.firstTo}</span>
            </div>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Platform</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{match.platform}</span>
            </div>
          </div>

          {/* Entry Fee & Prize */}
          <div className="grid grid-cols-2 gap-6 text-center">
            <div>
              <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Entry</span>
              <div className="flex items-center justify-center gap-1.5">
                <span className={`text-base font-bold ${isFree ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-900 dark:text-white'}`}>
                  {isFree ? 'FREE' : match.entryFee.toFixed(2)}
                </span>
                {!isFree && <CoinIcon size={18} />}
              </div>
            </div>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-white/50">Prize</span>
              <div className="flex items-center justify-center gap-1.5">
                <span
                  className={`text-base font-bold ${isFree ? 'text-gray-400 dark:text-white/60' : 'bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent'}`}
                >
                  {isFree ? 'NONE' : match.prize.toFixed(2)}
                </span>
                {!isFree && <CoinIcon size={18} />}
              </div>
            </div>
          </div>

          {/* Join Button */}
          <motion.button
            whileHover={!isFull ? { scale: 1.02, y: -2 } : {}}
            whileTap={!isFull ? { scale: 0.98 } : {}}
            onClick={() => !isFull && onJoin(match.id)}
            disabled={isFull}
            className={`w-full rounded-xl py-3.5 text-base font-bold transition-all ${
              isFull
                ? 'cursor-not-allowed bg-gray-200 text-gray-400 dark:bg-white/5 dark:text-white/40'
                : 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-lg hover:shadow-xl hover:shadow-winalia-rose/40'
            }`}
          >
            {isFull ? 'FULL' : 'Join Now'}
          </motion.button>
        </div>
      </motion.div>

      {/* Snipe Modal */}
      <SnipeModal
        isOpen={showSnipeModal}
        onClose={() => setShowSnipeModal(false)}
        onJoin={() => {
          setShowSnipeModal(false);
          onJoin(match.id);
        }}
      />
    </>
  );
}
