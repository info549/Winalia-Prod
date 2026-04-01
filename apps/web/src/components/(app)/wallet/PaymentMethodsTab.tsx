'use client';

import { motion } from 'framer-motion';
import { Plus, AlertCircle, ChevronRight } from 'lucide-react';
import PaymentMethodCard from './PaymentMethodCard';
import type { PaymentMethod } from '@/lib/(app)/wallet/service';

type PaymentMethodsTabProps = {
  methods: PaymentMethod[];
};

export default function PaymentMethodsTab({ methods }: PaymentMethodsTabProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white">Saved Payment Methods</h3>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
          >
            <Plus className="h-3.5 w-3.5" />
            Add New
          </motion.button>
        </div>
        <div className="space-y-3">
          {methods.map((method, index) => (
            <PaymentMethodCard key={method.id} method={method} index={index} />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-winalia-violet/20 text-winalia-violet">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-medium text-slate-900 dark:text-white">
              Need help with payments?
            </h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-white/50">
              Contact our support team for assistance.
            </p>
            <motion.button
              whileHover={{ x: 4 }}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-winalia-violet transition-colors hover:text-winalia-rose"
            >
              Contact Support
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
