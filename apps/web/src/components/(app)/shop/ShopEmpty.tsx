'use client';

import { motion } from 'framer-motion';
import { Package } from 'lucide-react';

type ShopEmptyProps = {
  message?: string;
};

export default function ShopEmpty({ message }: ShopEmptyProps) {
  return (
    <div className="flex min-h-[300px] items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex max-w-md flex-col items-center gap-4 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 dark:bg-white/10">
          <Package className="h-8 w-8 text-gray-400 dark:text-white/40" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">No Items Found</h3>
          <p className="text-sm text-gray-600 dark:text-white/60">
            {message || 'No items match your current filters. Try adjusting your selection.'}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
