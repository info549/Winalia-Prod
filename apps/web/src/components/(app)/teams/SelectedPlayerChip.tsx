'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';

type SelectedPlayerChipProps = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  onRemove: () => void;
  disabled?: boolean;
};

export default function SelectedPlayerChip({
  name,
  username,
  avatar,
  onRemove,
  disabled = false,
}: SelectedPlayerChipProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="inline-flex items-center gap-2 rounded-full bg-gray-200 px-3 py-1 text-xs text-gray-900 dark:bg-white/10 dark:text-white"
    >
      <Image
        src={avatar}
        alt={name}
        width={20}
        height={20}
        className="h-5 w-5 rounded-full object-cover"
      />
      {name} (@{username})
      <motion.button
        type="button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onRemove}
        disabled={disabled}
        className="rounded-full bg-gray-300 p-1 transition-colors duration-200 hover:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/10 dark:hover:bg-white/20"
        aria-label={`Remove ${name}`}
      >
        <X className="h-3 w-3" />
      </motion.button>
    </motion.span>
  );
}
