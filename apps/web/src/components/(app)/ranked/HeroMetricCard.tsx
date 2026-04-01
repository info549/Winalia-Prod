'use client';

import { motion } from 'framer-motion';
import { Users, Target, Zap, Trophy } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

const iconMap = {
  Users,
  Target,
  Zap,
  Trophy,
} as const;

type IconName = keyof typeof iconMap;

type HeroMetricCardProps = {
  label: string;
  value: string;
  iconName: IconName;
  gradient: string;
  index: number;
};

export default function HeroMetricCard({ label, value, iconName, gradient, index }: HeroMetricCardProps) {
  const Icon = iconMap[iconName];
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.fadeInUp(index * 2)}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center text-slate-900 shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d] dark:text-white dark:shadow-lg cursor-pointer"
    >
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-slate-500 dark:text-white/60">{label}</p>
    </motion.div>
  );
}
