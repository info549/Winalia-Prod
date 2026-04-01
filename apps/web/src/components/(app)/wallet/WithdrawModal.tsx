'use client';

import { useState } from 'react';
import { Download, ChevronDown, AlertCircle } from 'lucide-react';
import { Modal, QuickAmountButton } from '@/components/(app)/shared';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import WCoinIcon from '@/components/shared/WCoinIcon';

import type { PaymentMethod } from '@/lib/(app)/wallet/service';

type WithdrawModalProps = {
  isOpen: boolean;
  onClose: () => void;
  amount: string;
  onAmountChange: (value: string) => void;
  availableBalance: number;
  quickAmounts?: number[];
  paymentMethods?: PaymentMethod[];
};

export default function WithdrawModal({
  isOpen,
  onClose,
  amount,
  onAmountChange,
  availableBalance,
  quickAmounts = [10, 25, 50, 100],
  paymentMethods = [],
}: WithdrawModalProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (parseFloat(amount) > availableBalance) {
      alert('Insufficient balance');
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('amount', amount);
      if (selectedPaymentMethod) {
        formData.append('paymentMethodId', selectedPaymentMethod);
      }

      const response = await fetch('/wallet/withdraw', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          onClose();
          onAmountChange('');
        }, 3000);
      } else {
        alert(result.error || 'Withdrawal failed');
      }
    } catch (error) {
      console.error('Withdrawal error:', error);
      alert('An error occurred during withdrawal');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Withdrawal Requested"
        icon={AlertCircle}
        iconClassName="bg-green-500/20 text-green-400"
      >
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center dark:bg-green-900/20">
            <AlertCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Withdrawal Request Submitted
            </h3>
            <p className="text-slate-600 dark:text-white/70 mt-2">
              Your withdrawal request for ${amount} has been submitted and is pending admin approval.
            </p>
            <p className="text-sm text-slate-500 dark:text-white/40 mt-1">
              Request ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Withdraw Funds"
      icon={Download}
      iconClassName="bg-amber-500/20 text-amber-400"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/5">
          <span className="text-sm text-slate-600 dark:text-white/60">Available balance</span>
          <span className="text-lg font-bold text-slate-900 dark:text-white inline-flex items-center gap-1">
            ${availableBalance.toFixed(2)}
          </span>
        </div>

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
              max={availableBalance}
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
              onClick={(value) => onAmountChange(Math.min(value, availableBalance).toString())}
              isActive={amount === Math.min(amt, availableBalance).toString()}
            />
          ))}
        </div>

        {paymentMethods.length > 0 && (
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-white/70">
              Withdrawal Method (Optional)
            </label>
            <select
              value={selectedPaymentMethod}
              onChange={(e) => setSelectedPaymentMethod(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-winalia-violet focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              <option value="">Select payment method</option>
              {paymentMethods.map((method) => (
                <option key={method.id} value={method.id.toString()}>
                  {method.brand} •••• {method.lastFour}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-800/30 dark:bg-amber-900/10">
          <div className="flex gap-2">
            <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-amber-800 dark:text-amber-200">
              <p className="font-medium">Manual Approval Required</p>
              <p className="mt-1">
                All withdrawals require admin approval. Processing time: 1-2 business days after approval.
              </p>
            </div>
          </div>
        </div>

        <AnimatedGradientButton 
          type="submit" 
          className="w-full" 
          size="md"
          disabled={isSubmitting || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > availableBalance}
        >
          <span className="inline-flex items-center gap-1">
            {isSubmitting ? 'Submitting...' : `Withdraw $${amount || '0'}`}
          </span>
        </AnimatedGradientButton>

        <p className="text-center text-xs text-slate-500 dark:text-white/40">
          Minimum withdrawal: $1.00
        </p>
      </form>
    </Modal>
  );
}
