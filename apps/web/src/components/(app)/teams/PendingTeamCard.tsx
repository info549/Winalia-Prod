'use client';

import { motion } from 'framer-motion';

type PendingTeamCardProps = {
  id: number;
  name: string;
  members: number;
};

export default function PendingTeamCard({ name, members }: PendingTeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-amber-200 bg-amber-50 p-3 transition-colors duration-200 hover:bg-amber-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-amber-900 dark:text-white">{name}</p>
          <p className="text-xs text-amber-700 dark:text-white/60">{members} members requested</p>
        </div>
        <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
          Pending
        </span>
      </div>
    </motion.div>
  );
}
