'use client';

import { useReducedMotion } from 'framer-motion';

const pulseBlock = (shouldReduceMotion: boolean) =>
  `${shouldReduceMotion ? '' : 'pulse '}bg-gray-200/80 dark:bg-white/10`;

export default function SettingsSkeleton() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const pulse = shouldReduceMotion ? '' : 'pulse ';

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-3 py-6 sm:px-4 sm:py-8 lg:flex-row lg:gap-6">
      <div className="w-full lg:w-72 lg:flex-shrink-0">
        <div className={`${pulse}h-48 rounded-3xl border border-gray-200 bg-white/60 shadow-sm dark:border-white/10 dark:bg-white/5`} />
      </div>

      <main className="flex-1 rounded-3xl border border-gray-200 bg-white/95 p-4 shadow-sm dark:border-white/10 dark:bg-[#050816]/95 sm:p-6">
        {/* Header skeleton */}
        <section className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className={`${pulse}h-12 w-12 rounded-full bg-gray-200/80 dark:bg-white/10`} />
            <div className="space-y-2">
              <div className={`${pulseBlock(shouldReduceMotion)} h-4 w-32 rounded-full`} />
              <div className={`${pulseBlock(shouldReduceMotion)} h-3 w-48 rounded-full`} />
            </div>
          </div>

          <div className="flex flex-1 flex-wrap justify-end gap-2">
            <div className={`${pulseBlock(shouldReduceMotion)} h-6 w-24 rounded-full`} />
            <div className={`${pulseBlock(shouldReduceMotion)} h-6 w-28 rounded-full`} />
          </div>
        </section>

        <div className={`${pulseBlock(shouldReduceMotion)} mb-4 h-px w-full sm:mb-6`} />

        {/* Content skeleton cards */}
        <div className="space-y-4 sm:space-y-5">
          {[1, 2, 3].map((card) => (
            <div
              key={card}
              className="rounded-2xl border border-gray-200 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-5"
            >
              <div className="space-y-3">
                <div className={`${pulseBlock(shouldReduceMotion)} h-4 w-40 rounded-full`} />
                <div className="space-y-2">
                  <div className={`${pulseBlock(shouldReduceMotion)} h-3 w-full rounded-full`} />
                  <div className={`${pulseBlock(shouldReduceMotion)} h-3 w-3/4 rounded-full`} />
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[1, 2, 3, 4].map((row) => (
                    <div key={row} className={`${pulseBlock(shouldReduceMotion)} h-8 rounded-xl`} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
