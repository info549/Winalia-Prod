'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { FilterTabs } from '@/components/(app)/shared';
import TransactionRow from './TransactionRow';
import type { Transaction as ServiceTransaction } from '@/lib/(app)/wallet/service';

type Transaction = ServiceTransaction & {
  icon: LucideIcon;
};

const TRANSACTION_FILTERS = ['All', 'Earnings', 'Deposits', 'Withdrawals'] as const;

type TransactionsTabProps = {
  transactions: Transaction[];
  filter: string;
  onFilterChange: (filter: string) => void;
};

export default function TransactionsTab({
  transactions,
  filter,
  onFilterChange,
}: TransactionsTabProps) {
  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'All') return true;
    if (filter === 'Earnings') return t.type === 'earning';
    if (filter === 'Deposits') return t.type === 'deposit';
    if (filter === 'Withdrawals') return t.type === 'withdrawal';
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterTabs
          tabs={TRANSACTION_FILTERS}
          activeTab={filter as (typeof TRANSACTION_FILTERS)[number]}
          onTabChange={onFilterChange}
          size="sm"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]">
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {filteredTransactions.map((transaction, index) => (
            <TransactionRow key={transaction.id} transaction={transaction} index={index} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
