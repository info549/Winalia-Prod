import { motion } from 'framer-motion';

export function MatchCardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-white/10 animate-pulse" />
        <div className="space-y-2">
          <div className="h-4 w-32 rounded bg-white/10 animate-pulse" />
          <div className="h-3 w-24 rounded bg-white/5 animate-pulse" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="h-6 w-20 rounded-full bg-white/10 animate-pulse" />
        <div className="h-6 w-16 rounded-full bg-white/10 animate-pulse" />
        <div className="h-6 w-20 rounded-full bg-white/10 animate-pulse" />
        <div className="h-6 w-24 rounded-full bg-white/10 animate-pulse" />
      </div>
    </motion.div>
  );
}
