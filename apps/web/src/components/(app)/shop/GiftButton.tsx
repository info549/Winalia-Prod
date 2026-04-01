'use client';

import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';

type GiftButtonProps = {
  onClick: (e: React.MouseEvent) => void;
  ariaLabel: string;
};

export default function GiftButton({ onClick, ariaLabel }: GiftButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation(); // Prevent card click
        onClick(e);
      }}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="absolute top-2 right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-lg cursor-pointer"
      aria-label={ariaLabel}
    >
      <Gift className="h-5 w-5 text-white" />
    </motion.button>
  );
}
