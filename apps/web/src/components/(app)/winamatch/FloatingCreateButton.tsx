'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

type FloatingCreateButtonProps = {
  onClick: () => void;
};

export default function FloatingCreateButton({ onClick }: FloatingCreateButtonProps) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed z-40 right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:bottom-6 md:right-6"
    >
      {/* Main Button */}
      <motion.button
        whileHover={{ scale: 1.15, rotate: 90 }}
        whileTap={{ scale: 0.85 }}
        onClick={onClick}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose shadow-2xl shadow-winalia-violet/50 transition-shadow hover:shadow-winalia-rose/70"
        aria-label="Create match"
      >
        <Plus className="relative z-10 h-6 w-6 text-white" strokeWidth={3} />
      </motion.button>
    </motion.div>
  );
}
