'use client';

import { motion } from 'framer-motion';
import { Wallet, TrendingUp, Upload, Download, ChevronRight } from 'lucide-react';
import WCoinIcon from '@/components/shared/WCoinIcon';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type BalanceCardProps = {
  balance: number;
  percentChange?: string;
  onDeposit: () => void;
  onWithdraw: () => void;
};

export default function BalanceCard({
  balance,
  percentChange = '+12.5%',
  onDeposit,
  onWithdraw,
}: BalanceCardProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.cardEntrance}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-winalia-violet to-winalia-rose p-4 sm:p-6 text-white shadow-2xl sm:col-span-2"
    >
      <motion.div
        animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDciLz48L3N2Zz4=')]"
      />
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-3">
          <div>
            <div className="mb-2 flex items-center justify-center gap-2 text-white/80">
              <Wallet className="h-5 w-5" />
              <p className="text-sm font-medium">Available Balance</p>
            </div>
            <p className="text-3xl sm:text-5xl font-bold inline-flex items-center gap-2">{balance}<WCoinIcon size={40} className="sm:!w-12 sm:!h-12" /></p>
            <div className="mt-2 flex items-center justify-center gap-2 text-emerald-200">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">{percentChange} this month</span>
            </div>
          </div>
        </div>
        <div className="mt-6 grid w-full gap-3 sm:grid-cols-2">
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDeposit}
            className="group flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-winalia-violet shadow-lg transition-all"
          >
            <Upload className="h-4 w-4" />
            <span>Deposit</span>
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onWithdraw}
            className="group flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all"
          >
            <Download className="h-4 w-4" />
            <span>Withdraw</span>
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>
      </div>
      <motion.div
        animate={{ opacity: [0.5, 0.7, 0.5], scale: [1, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-0 top-0 h-48 w-48 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/10 blur-3xl"
      />
    </motion.div>
  );
}
