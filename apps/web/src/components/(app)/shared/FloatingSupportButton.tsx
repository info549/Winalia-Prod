'use client';

import { motion } from 'framer-motion';
import { Headset } from 'lucide-react';

type FloatingSupportButtonProps = {
  onClick: () => void;
  hasSiblingButton?: boolean;
};

export default function FloatingSupportButton({ onClick, hasSiblingButton = false }: FloatingSupportButtonProps) {
  const baseMobileRight = hasSiblingButton ? 'right-[5.5rem]' : 'right-4';
  const baseDesktopRight = hasSiblingButton ? 'md:right-[6rem]' : 'md:right-6';
  const containerClasses = `fixed z-40 ${baseMobileRight} bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:bottom-6 ${baseDesktopRight}`;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={containerClasses}
    >
      {/* Main Button */}
      <motion.button
        whileHover={{ scale: 1.15, rotate: 15 }}
        whileTap={{ scale: 0.85 }}
        onClick={onClick}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose shadow-2xl shadow-winalia-violet/50 transition-shadow hover:shadow-winalia-rose/70"
        aria-label="Get support"
      >
        <Headset className="relative z-10 h-6 w-6 text-white" strokeWidth={2} />
      </motion.button>
    </motion.div>
  );
}
