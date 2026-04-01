import { motion } from 'framer-motion';

export function BenefitCardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-xl border border-white/5 bg-white/[0.02] p-4 text-center"
    >
      <div className="mx-auto h-12 w-12 rounded-xl bg-white/10 animate-pulse" />
      <div className="mx-auto mt-3 h-4 w-24 rounded bg-white/10 animate-pulse" />
      <div className="mx-auto mt-2 h-3 w-32 rounded bg-white/5 animate-pulse" />
    </motion.div>
  );
}