'use client';

import { motion } from 'framer-motion';
import type { LeaderboardView } from '@/lib/(app)/rankings/types';

type LeaderboardViewToggleProps = {
  leaderboardView: LeaderboardView;
  onViewChange: (view: LeaderboardView) => void;
};

export default function LeaderboardViewToggle({ leaderboardView, onViewChange }: LeaderboardViewToggleProps) {
  return (
    <div className="flex gap-2 rounded-full bg-gray-100 p-1 text-xs font-semibold dark:bg-white/5">
      <motion.button
        type="button"
        onClick={() => onViewChange('players')}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`flex-1 rounded-full px-4 py-2 transition ${
          leaderboardView === 'players'
            ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-lg'
            : 'text-gray-700 hover:text-gray-900 dark:text-white/70 dark:hover:text-white'
        }`}
      >
        Players
      </motion.button>
      <motion.button
        type="button"
        onClick={() => onViewChange('teams')}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`flex-1 rounded-full px-4 py-2 transition ${
          leaderboardView === 'teams'
            ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-lg'
            : 'text-gray-700 hover:text-gray-900 dark:text-white/70 dark:hover:text-white'
        }`}
      >
        Teams
      </motion.button>
    </div>
  );
}