'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  childVariants,
  cardVariants,
  staggerContainer,
  sectionVariants,
  sectionViewport,
  cardsViewport,
} from '@/components/shared/AnimationConfig';

interface StepItem {
  icon: LucideIcon;
  title: string;
  description: string;
  number?: string;
}

interface StepsSectionProps {
  title: string;
  subtitle?: string;
  steps: StepItem[];
  showNumbers?: boolean;
  columns?: 2 | 3 | 4;
}

export default function StepsSection({
  title,
  subtitle,
  steps,
  showNumbers = false,
  columns = 3,
}: StepsSectionProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="flex flex-col items-center text-center gap-3">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h2>
        {subtitle && <p className="max-w-3xl text-base text-gray-600">{subtitle}</p>}
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={cardsViewport}
        className={`grid gap-6 ${gridCols[columns]}`}
      >
        {steps.map((step, index) => {
          const Icon = step.icon;
          const stepNumber = step.number ?? (index + 1).toString();

          return (
            <motion.div
              key={step.title}
              variants={cardVariants}
              custom={{ delay: index * 0.05 }}
              className="relative flex flex-col gap-4 rounded-2xl border border-purple-100/70 bg-white/95 p-6 text-center shadow-sm shadow-purple-200/40"
            >
              {showNumbers && (
                <div className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-rose-600 text-sm font-bold text-white shadow-md">
                  {stepNumber}
                </div>
              )}
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 via-white to-rose-100 text-purple-700">
                <Icon className="h-6 w-6" />
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
