'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Target, Calendar, Award } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type StatCardProps = {
  label: string;
  value: string;
  iconName: 'Trophy' | 'Users' | 'Target' | 'Calendar' | 'Award';
  gradient: string;
  index: number;
};

const iconMap = {
  Trophy,
  Users,
  Target,
  Calendar,
  Award,
};

export default function StatCard({ label, value, iconName, gradient, index }: StatCardProps) {
  const variants = useAccessibleVariants();
  const Icon = iconMap[iconName];

  return (
    <motion.div
      variants={variants.fadeInUp(index * 2)}
      whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d] cursor-pointer"
    >
      <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-gradient-to-br opacity-10 blur-xl dark:opacity-20" style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
      <div className="relative z-10">
        <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-xs text-gray-600 dark:text-white/60">{label}</p>
      </div>
    </motion.div>
  );
}
