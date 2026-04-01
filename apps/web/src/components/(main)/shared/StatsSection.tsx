'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  childVariants,
  sectionVariants,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

interface StatItem {
  label: string;
  value: string;
  icon?: LucideIcon;
  gradient?: string;
}

interface StatsSectionProps {
  title?: string;
  subtitle?: string;
  stats: StatItem[];
  columns?: 2 | 3 | 4;
  variant?: 'default' | 'cards' | 'compact';
}

export default function StatsSection({
  title,
  subtitle,
  stats,
  columns = 3,
  variant = 'default',
}: StatsSectionProps) {
  const gridCols = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      {title && (
        <motion.div variants={childVariants} className="flex flex-col items-center text-center gap-3">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
          {subtitle && <p className="max-w-2xl text-base text-gray-600">{subtitle}</p>}
        </motion.div>
      )}

      <motion.div
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        className={`grid gap-6 ${gridCols[columns]}`}
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const isCard = variant === 'cards';
          const isCompact = variant === 'compact';

          return (
            <motion.div
              key={stat.label}
              variants={childVariants}
              custom={{ delay: index * 0.05 }}
              className={`flex flex-col items-center text-center ${
                isCard
                  ? 'rounded-2xl border border-purple-100/70 bg-white/95 p-6 shadow-sm shadow-purple-200/40'
                  : isCompact
                  ? 'p-4'
                  : 'p-6'
              }`}
            >
              {Icon && (
                <span
                  className={`mb-3 inline-flex items-center justify-center rounded-2xl bg-gradient-to-br ${
                    stat.gradient ?? 'from-purple-100 via-white to-rose-100'
                  } text-purple-700 ${
                    isCompact ? 'h-10 w-10' : 'h-12 w-12'
                  }`}
                >
                  <Icon className={isCompact ? 'h-5 w-5' : 'h-6 w-6'} />
                </span>
              )}
              <div className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-gray-600">{stat.label}</div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
