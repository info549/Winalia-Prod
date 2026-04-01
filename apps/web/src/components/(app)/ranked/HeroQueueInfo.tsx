'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Crown, Trophy, Flame, LucideIcon } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type HeroQueueInfoProps = {
  rank: string;
  elo: number;
  streak: string;
  getDivisionBadgeSrc: (division: string) => string | undefined;
};

export default function HeroQueueInfo({ rank, elo, streak, getDivisionBadgeSrc }: HeroQueueInfoProps) {
  const variants = useAccessibleVariants();

  const infoCards = [
    {
      label: 'Rank',
      value: rank,
      icon: Crown,
      gradient: 'from-amber-400 to-amber-600',
    },
    {
      label: 'Elo',
      value: elo.toLocaleString(),
      icon: Trophy,
      gradient: 'from-winalia-violet to-winalia-rose',
    },
    {
      label: 'Streak',
      value: streak,
      icon: Flame,
      gradient: 'from-emerald-400 to-lime-400',
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.staggerContainer}
      className="grid gap-4 sm:grid-cols-3"
    >
      {infoCards.map((info, index) => {
        const Icon = info.icon;
        const badgeSrc = info.label === 'Rank' ? getDivisionBadgeSrc(rank) : null;
        return (
          <motion.div
            key={info.label}
            variants={variants.fadeInUp(index * 2)}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_15px_35px_-20px_rgba(0,0,0,0.9)] cursor-pointer"
          >
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-white/60">{info.label}</p>
              <p className="text-xl font-semibold text-slate-900 dark:text-white">{info.value}</p>
            </div>
            {badgeSrc ? (
              <Image
                src={badgeSrc}
                alt={`${info.value} badge`}
                width={56}
                height={56}
                className="h-14 w-14 object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)]"
                priority
              />
            ) : (
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${info.gradient} text-white shadow-lg`}
              >
                <Icon className="h-6 w-6" />
              </div>
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
}
