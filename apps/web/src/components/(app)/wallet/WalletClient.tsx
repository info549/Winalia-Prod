'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CreditCard, Trophy, Target, Gift, Wallet, Banknote } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { PageHeader, FilterTabs } from '@/components/(app)/shared';
import BalanceCard from './BalanceCard';
import SnipeCard from './SnipeCard';
import TransactionsTab from './TransactionsTab';
import PaymentMethodsTab from './PaymentMethodsTab';
import DepositModal from './DepositModal';
import WithdrawModal from './WithdrawModal';
import type { WalletBalance, Transaction, PaymentMethod } from '@/lib/(app)/wallet/service';

const TABS = ['Transactions', 'Payment Methods'] as const;

const ICONS: Record<string, typeof Trophy> = {
  earning: Trophy,
  deposit: CreditCard,
  withdrawal: Banknote,
  purchase: Wallet,
};

type WalletClientProps = {
  balance: WalletBalance;
  transactions: Transaction[];
  paymentMethods: PaymentMethod[];
};

export default function WalletClient({ 
  balance, 
  transactions, 
  paymentMethods 
}: WalletClientProps) {
  const variants = useAccessibleVariants();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Transactions');
  const [transactionFilter, setTransactionFilter] = useState('All');
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const availableBalance = balance.available;
  const totalEarnings = balance.totalEarnings;
  
  // Transform transactions with icons
  const transactionsWithIcons = transactions.map(tx => ({
    ...tx,
    icon: ICONS[tx.type] || Gift,
  }));

  return (
    <div className="space-y-6 sm:space-y-8">
      <PageHeader
        title="Wallet"
        description="Manage your balance, deposits and withdrawals"
      />

      {/* Balance Cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.staggerContainer}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <BalanceCard
          balance={availableBalance}
          onDeposit={() => setShowDepositModal(true)}
          onWithdraw={() => setShowWithdrawModal(true)}
        />
        <SnipeCard snipeTokens={balance.snipeTokens} />
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(30)}
      >
        <FilterTabs
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          variant="underline"
        />
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'Transactions' ? (
          <TransactionsTab 
            transactions={transactionsWithIcons} 
            filter={transactionFilter}
            onFilterChange={setTransactionFilter}
          />
        ) : (
          <PaymentMethodsTab 
            methods={paymentMethods} 
          />
        )}
      </AnimatePresence>

      {/* Modals */}
      <DepositModal
        isOpen={showDepositModal}
        onClose={() => setShowDepositModal(false)}
        amount={depositAmount}
        onAmountChange={setDepositAmount}
      />
      <WithdrawModal
        isOpen={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        amount={withdrawAmount}
        onAmountChange={setWithdrawAmount}
        availableBalance={availableBalance}
        paymentMethods={paymentMethods}
      />
    </div>
  );
}
