'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import WCoinIcon from '@/components/shared/WCoinIcon';
import type { Transaction } from '@/lib/(app)/wallet/service';

type TransactionWithIcon = Transaction & {
  icon: LucideIcon;
};

type TransactionRowProps = {
  transaction: TransactionWithIcon;
  index: number;
};

export default function TransactionRow({ transaction, index }: TransactionRowProps) {
  const IconComponent = transaction.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ backgroundColor: 'rgba(15,23,42,0.04)', x: 4 }}
      className="flex items-center justify-between p-4 transition-colors dark:hover:bg-white/[0.02]"
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            transaction.type === 'earning'
              ? 'bg-emerald-500/20 text-emerald-500 dark:text-emerald-400'
              : transaction.type === 'deposit'
                ? 'bg-blue-500/20 text-blue-500 dark:text-blue-400'
                : 'bg-amber-500/20 text-amber-500 dark:text-amber-400'
          }`}
        >
          <IconComponent className="h-5 w-5" />
        </div>
        <div>
          <p className="font-medium text-slate-900 dark:text-white">{transaction.method}</p>
          <p className="text-xs text-slate-500 dark:text-white/50">{transaction.date}</p>
        </div>
      </div>
      <div className="text-right">
        <p
          className={`font-bold ${
            transaction.type === 'withdrawal'
              ? 'text-amber-500 dark:text-amber-400'
              : 'text-emerald-500 dark:text-emerald-400'
          }`}
        >
          <span className="inline-flex items-center gap-0.5">{transaction.type === 'withdrawal' ? '-' : '+'}{transaction.amount}<WCoinIcon size={18} /></span>
        </p>
        <span
          className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
            transaction.status === 'completed'
              ? 'bg-emerald-500/20 text-emerald-500 dark:text-emerald-400'
              : 'bg-amber-500/20 text-amber-500 dark:text-amber-400'
          }`}
        >
          {transaction.status === 'completed' ? 'Completed' : 'Pending'}
        </span>
      </div>
    </motion.div>
  );
}
