'use client';

import { useReducedMotion } from 'framer-motion';

const cardClass =
  'rounded-2xl border border-gray-200 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.04]';

export default function DashboardSkeleton() {
  const shouldReduceMotion = useReducedMotion();
  const pulseBlock = `${shouldReduceMotion ? '' : 'pulse '}bg-gray-200/80 dark:bg-white/10`;

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Greeting */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <div className={`${pulseBlock} h-4 w-24 rounded-full`} />
          <div className={`${pulseBlock} h-10 w-48 rounded-lg`} />
        </div>
        <div className={`${pulseBlock} h-11 w-32 rounded-full`} />
      </div>

      {/* Quick Access Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2].map((key) => (
          <div key={key} className={`${cardClass}`}>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              <div className={`${pulseBlock} h-16 w-16 rounded-2xl`} />
              <div className="flex-1 space-y-3">
                <div className={`${pulseBlock} h-4 w-32 rounded-full`} />
                <div className={`${pulseBlock} h-3 w-24 rounded-full`} />
                <div className="flex gap-3">
                  <div className={`${pulseBlock} h-3 w-20 rounded-full`} />
                  <div className={`${pulseBlock} h-3 flex-1 rounded-full`} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Battle Pass */}
      <div className={`${cardClass} space-y-4`}>
        <div className={`${pulseBlock} h-4 w-40 rounded-full`} />
        <div className={`${pulseBlock} h-3 w-24 rounded-full`} />
        <div className={`${pulseBlock} h-3 rounded-full`} />
        <div className="overflow-hidden rounded-full border border-gray-200/50 dark:border-white/10">
          <div className="h-4 w-full bg-transparent">
            <div className={`${pulseBlock} h-full w-1/2`} />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((key) => (
          <div key={key} className={`${cardClass} space-y-3`}>
            <div className={`${pulseBlock} h-10 w-10 rounded-full`} />
            <div className={`${pulseBlock} h-3 w-20 rounded-full`} />
            <div className={`${pulseBlock} h-5 w-16 rounded-lg`} />
          </div>
        ))}
      </div>

      {/* Bottom grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {[1, 2].map((column) => (
          <div key={column} className={`${cardClass} space-y-4`}>
            <div className={`${pulseBlock} h-4 w-32 rounded-full`} />
            <div className="space-y-3">
              {[1, 2, 3].map((row) => (
                <div key={`${column}-${row}`} className="flex items-center gap-3">
                  <div className={`${pulseBlock} h-10 w-10 rounded-full`} />
                  <div className="flex-1 space-y-2">
                    <div className={`${pulseBlock} h-3 w-32 rounded-full`} />
                    <div className="flex gap-2">
                      <div className={`${pulseBlock} h-3 w-16 rounded-full`} />
                      <div className={`${pulseBlock} h-3 flex-1 rounded-full`} />
                    </div>
                  </div>
                  <div className={`${pulseBlock} h-3 w-10 rounded-full`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
