'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

type TeamMemberCardProps = {
  id: number;
  username: string;
  role: string;
  avatar: string;
  onRemove?: () => void;
  showRemoveButton?: boolean;
};

export default function TeamMemberCard({
  username,
  role,
  avatar,
  onRemove,
  showRemoveButton = false,
}: TeamMemberCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 transition-colors duration-200 hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full ring-2 ring-gray-200 dark:ring-white/10">
          <Image
            src={avatar}
            alt={username}
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{username}</p>
          <p className="text-xs text-gray-600 dark:text-white/60">{role}</p>
        </div>
      </div>
      {showRemoveButton && onRemove && (
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRemove}
          className="text-xs font-semibold text-rose-600 transition-colors duration-200 hover:text-rose-700 dark:text-rose-300 dark:hover:text-rose-200"
        >
          Remove
        </motion.button>
      )}
    </motion.div>
  );
}
