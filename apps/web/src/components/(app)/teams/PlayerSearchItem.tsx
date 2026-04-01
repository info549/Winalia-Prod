'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

type PlayerSearchItemProps = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  role: string;
  onAdd: () => void;
  disabled?: boolean;
};

export default function PlayerSearchItem({
  name,
  username,
  avatar,
  role,
  onAdd,
  disabled = false,
}: PlayerSearchItemProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 px-3 py-2 transition-colors duration-200 hover:bg-gray-100 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <div className="flex items-center gap-3">
        <Image
          src={avatar}
          alt={name}
          width={36}
          height={36}
          className="h-9 w-9 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{name}</p>
          <p className="text-xs text-gray-600 dark:text-white/60">
            @{username} • {role}
          </p>
        </div>
      </div>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAdd}
        disabled={disabled}
        className="rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-3 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Add
      </motion.button>
    </motion.div>
  );
}
