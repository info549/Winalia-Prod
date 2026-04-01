'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { childVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

interface RevenueCalculatorProps {
  title: string;
  subtitle?: string;
  rewardPerUnit: number;
  unitLabel: string;
  minValue?: number;
  maxValue?: number;
  step?: number;
  defaultValue?: number;
}

export default function RevenueCalculator({
  title,
  subtitle,
  rewardPerUnit,
  unitLabel,
  minValue = 5,
  maxValue = 200,
  step = 5,
  defaultValue = 25,
}: RevenueCalculatorProps) {
  const [value, setValue] = useState(defaultValue);

  const estimatedTotal = useMemo(() => {
    return value * rewardPerUnit;
  }, [value, rewardPerUnit]);

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="w-full max-w-3xl mx-auto"
    >
      <motion.div
        variants={childVariants}
        className="rounded-3xl border border-purple-100/80 bg-white/95 p-8 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)] backdrop-blur"
      >
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
        )}

        <div className="mt-6 space-y-5">
          <div>
            <div className="flex items-center justify-between text-sm font-semibold text-gray-600">
              <span>{unitLabel}</span>
              <span>{value} {unitLabel.toLowerCase()}</span>
            </div>
            <input
              type="range"
              min={minValue}
              max={maxValue}
              step={step}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              className="mt-3 w-full accent-[#7414FF]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Projected {unitLabel.toLowerCase()}</p>
              <p className="mt-1 text-base font-bold text-gray-900">{value} {unitLabel.toLowerCase()}</p>
              <p className="text-sm text-purple-600">Based on your slider</p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Reward per {unitLabel.toLowerCase().slice(0, -1)}</p>
              <p className="mt-1 text-base font-bold text-gray-900">{rewardPerUnit.toFixed(2)}</p>
              <p className="text-sm text-purple-600">Guaranteed payout</p>
            </div>
          </div>

          <div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-winalia-violet to-winalia-rose p-6 text-white shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Estimated total</p>
            <p className="mt-2 text-4xl font-extrabold">{estimatedTotal.toFixed(2)}</p>
            <p className="mt-1 text-sm text-white/80">Assuming {rewardPerUnit.toFixed(2)} per {unitLabel.toLowerCase().slice(0, -1)}.</p>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
