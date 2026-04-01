'use client';

import { motion } from 'framer-motion';
import WCoinIcon from '@/components/shared/WCoinIcon';

type QuickAmountButtonProps = {
  amount: number;
  onClick: (amount: number) => void;
  isActive?: boolean;
};

export default function QuickAmountButton({
  amount,
  onClick,
  isActive = false,
}: QuickAmountButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(amount)}
      className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
        isActive
          ? 'bg-winalia-violet text-white'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10'
      }`}
    >
      <span className="inline-flex items-center gap-1">{amount}<WCoinIcon size={18} /></span>
    </motion.button>
  );
}
