import { motion } from 'framer-motion';

export function PlanCardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-[#0d1629] to-[#0a0f1d] p-6 shadow-lg"
    >
      {/* Header Skeleton */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="h-6 w-24 rounded-lg bg-white/10 animate-pulse" />
          <div className="mt-2 h-4 w-full rounded bg-white/5 animate-pulse" />
        </div>
        <div className="h-10 w-10 rounded-xl bg-white/10 animate-pulse" />
      </div>

      {/* Price Skeleton */}
      <div className="mt-6 flex items-baseline gap-2">
        <div className="h-9 w-20 rounded-lg bg-white/10 animate-pulse" />
        <div className="h-4 w-16 rounded bg-white/5 animate-pulse" />
      </div>

      {/* Button Skeleton */}
      <div className="mt-5 h-10 w-full rounded-xl bg-white/10 animate-pulse" />

      {/* Features Skeleton */}
      <div className="mt-6 space-y-3">
        <div className="h-4 w-32 rounded bg-white/10 animate-pulse" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-2.5">
            <div className="h-4 w-4 rounded bg-white/5 animate-pulse" />
            <div className="h-3 flex-1 rounded bg-white/5 animate-pulse" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}