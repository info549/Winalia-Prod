'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

type PaymentMethod = {
  id: number;
  type: 'card' | 'paypal';
  name: string;
  expiry?: string;
  email?: string;
  isDefault: boolean;
  brand: string;
};

type PaymentMethodCardProps = {
  method: PaymentMethod;
  index: number;
};

export default function PaymentMethodCard({ method, index }: PaymentMethodCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ x: 4, scale: 1.005 }}
      whileTap={{ scale: 0.995 }}
      className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors dark:border-white/5 dark:bg-white/[0.02]"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-slate-100 dark:bg-white/10">
          {method.type === 'card' ? (
            <span className="text-sm font-bold text-slate-900 dark:text-white">{method.brand}</span>
          ) : (
            <span className="text-xs font-bold">
              <span className="text-[#0070BA]">Pay</span>
              <span className="text-[#003087]">Pal</span>
            </span>
          )}
        </div>
        <div>
          <p className="font-medium text-slate-900 dark:text-white">{method.name}</p>
          <p className="text-xs text-slate-500 dark:text-white/50">
            {method.type === 'card' ? `Expires ${method.expiry}` : method.email}
          </p>
        </div>
        {method.isDefault && (
          <span className="rounded-full bg-winalia-violet/20 px-2 py-0.5 text-[10px] font-medium text-winalia-violet">
            Default
          </span>
        )}
      </div>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:text-white/40 dark:hover:bg-white/10 dark:hover:text-white"
      >
        <ExternalLink className="h-4 w-4" />
      </motion.button>
    </motion.div>
  );
}
