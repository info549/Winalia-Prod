'use client';

import { useState } from 'react';
import { Upload, ChevronDown, CreditCard, Wallet } from 'lucide-react';
import { Modal, QuickAmountButton } from '@/components/(app)/shared';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import WCoinIcon from '@/components/shared/WCoinIcon';

type DepositModalProps = {
  isOpen: boolean;
  onClose: () => void;
  amount: string;
  onAmountChange: (value: string) => void;
  quickAmounts?: number[];
};

export default function DepositModal({
  isOpen,
  onClose,
  amount,
  onAmountChange,
  quickAmounts = [10, 25, 50, 100],
}: DepositModalProps) {
  const [provider, setProvider] = useState<'xsolla' | 'viva'>('xsolla');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (!email || !fullName) {
      alert('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('amount', amount);
      formData.append('provider', provider);
      formData.append('email', email);
      formData.append('fullName', fullName);

      const response = await fetch('/wallet/deposit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success && result.paymentUrl) {
        // Redirect to payment provider
        window.location.href = result.paymentUrl;
      } else {
        alert(result.error || 'Deposit failed');
      }
    } catch (error) {
      console.error('Deposit error:', error);
      alert('An error occurred during deposit');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Deposit Funds"
      icon={Upload}
      iconClassName="bg-emerald-500/20 text-emerald-400"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-white/70">
            Amount (USD)
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="1"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-4 pr-12 text-xl font-bold text-slate-900 placeholder-slate-400 focus:border-winalia-violet focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/30"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-600 dark:text-white/70">
              USD
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          {quickAmounts.map((amt) => (
            <QuickAmountButton
              key={amt}
              amount={amt}
              onClick={(a) => onAmountChange(a.toString())}
              isActive={amount === amt.toString()}
            />
          ))}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-white/70">
            Payment Provider
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setProvider('xsolla')}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition-colors ${
                provider === 'xsolla'
                  ? 'border-winalia-violet bg-winalia-violet/10 text-winalia-violet'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-white/20'
              }`}
            >
              <CreditCard className="h-4 w-4" />
              Xsolla
            </button>
            <button
              type="button"
              onClick={() => setProvider('viva')}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition-colors ${
                provider === 'viva'
                  ? 'border-winalia-violet bg-winalia-violet/10 text-winalia-violet'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:border-white/20'
              }`}
            >
              <Wallet className="h-4 w-4" />
              Viva Wallet
            </button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-white/70">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-winalia-violet focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/30"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-white/70">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="John Doe"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-winalia-violet focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/30"
          />
        </div>

        <AnimatedGradientButton 
          type="submit" 
          className="w-full" 
          size="md"
          disabled={isSubmitting}
        >
          <span className="inline-flex items-center gap-1">
            {isSubmitting ? 'Processing...' : `Deposit $${amount || '0'}`}
          </span>
        </AnimatedGradientButton>

        <p className="text-center text-xs text-slate-500 dark:text-white/40">
          Secure payment powered by {provider === 'xsolla' ? 'Xsolla' : 'Viva Wallet'}
        </p>
      </form>
    </Modal>
  );
}
