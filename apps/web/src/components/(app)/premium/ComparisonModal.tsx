'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { childVariants, staggerContainer } from '@/components/shared/AnimationConfig';
import { useComparisonFeatures } from '@/hooks/(app)/premium';
import { ErrorState } from '@/components/(app)/premium/ErrorState';

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const planColumns = [
  { key: 'free', label: 'Free', price: '0', subline: 'Current tier' },
  { key: 'plus', label: 'Plus', price: '2,99', subline: 'per month' },
  { key: 'premium', label: 'Premium', price: '7,49', subline: 'per month' },
];

function ComparisonSkeleton() {
  return (
    <div className="min-w-[600px] rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 overflow-hidden shadow-sm dark:border-white/10 dark:from-[#0d1629] dark:to-[#0a0f1d]">
      {/* Header Skeleton */}
      <div className="grid grid-cols-4 gap-4 p-6 border-b border-gray-200 bg-gray-100 dark:border-white/10 dark:bg-white/5">
        <div className="h-5 w-32 rounded bg-gray-200 animate-pulse dark:bg-white/10" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="text-center space-y-2">
            <div className="h-5 w-20 mx-auto rounded bg-gray-200 animate-pulse dark:bg-white/10" />
            <div className="h-3 w-16 mx-auto rounded bg-gray-100 animate-pulse dark:bg-white/5" />
          </div>
        ))}
      </div>

      {/* Body Skeleton */}
      <div className="divide-y divide-gray-200 dark:divide-white/5">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="grid grid-cols-4 gap-4 p-6">
            <div className="h-4 w-40 rounded bg-gray-100 animate-pulse dark:bg-white/5" />
            {[1, 2, 3].map((j) => (
              <div key={j} className="flex items-center justify-center">
                <div className="h-4 w-12 rounded bg-gray-100 animate-pulse dark:bg-white/5" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ComparisonModal({ isOpen, onClose }: ComparisonModalProps) {
  const { data: comparisonData, isLoading, error, refetch } = useComparisonFeatures();

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 32 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 32 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 shadow-2xl dark:border-white/10 dark:from-[#0d1629] dark:to-[#0a0f1d]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-white/10">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Compare Plans</h2>
                  <p className="mt-1 text-sm text-gray-600 dark:text-white/60">Choose the plan that fits your needs</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-6 w-6" />
                </motion.button>
              </div>

              {/* Content */}
              <div className="overflow-y-auto p-6" style={{ maxHeight: 'calc(90vh - 88px)' }}>
                {error ? (
                  <ErrorState message={error} onRetry={refetch} />
                ) : isLoading ? (
                  <div className="overflow-x-auto">
                    <ComparisonSkeleton />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <div className="min-w-[600px] rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 overflow-hidden shadow-sm dark:border-white/10 dark:from-[#0d1629] dark:to-[#0a0f1d]">
                      {/* Table Header */}
                      <div className="grid grid-cols-4 gap-4 p-6 border-b border-gray-200 bg-gray-100 dark:border-white/10 dark:bg-white/5">
                        <div className="font-bold text-gray-900 dark:text-white">Key Features</div>
                        {planColumns.map((column) => (
                          <div key={column.key} className="text-center">
                            <div className="font-bold text-gray-900 dark:text-white">{column.label}</div>
                            <div className="text-xs text-gray-600 dark:text-white/50 mt-1">{column.subline}</div>
                          </div>
                        ))}
                      </div>

                      {/* Table Body - Grouped by Category */}
                      <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                      >
                        {comparisonData?.map((category, categoryIndex) => (
                          <div key={category.category}>
                            {/* Category Header */}
                            <div className="bg-gray-100 px-6 py-3 border-y border-gray-200 dark:bg-white/[0.02] dark:border-white/5">
                              <h3 className="text-sm font-bold text-gray-900 dark:text-white/90">{category.category}</h3>
                            </div>

                            {/* Category Features */}
                            <div className="divide-y divide-gray-200 dark:divide-white/5">
                              {category.features.map((feature, featureIndex) => (
                                <motion.div
                                  key={feature.name}
                                  variants={childVariants}
                                  custom={(categoryIndex * 10 + featureIndex) * 0.05}
                                  className="grid grid-cols-4 gap-4 p-6 transition-all duration-300 hover:bg-gray-50 dark:hover:bg-white/[0.03]"
                                >
                                  <div className="text-gray-800 font-medium text-sm dark:text-white/80">{feature.name}</div>

                                  {planColumns.map((column) => {
                                    const value = feature[column.key as keyof typeof feature];
                                    const isBoolean = typeof value === 'boolean';

                                    return (
                                      <div key={`${feature.name}-${column.key}`} className="text-center flex items-center justify-center">
                                        {isBoolean ? (
                                          value ? (
                                            <Check className="h-5 w-5 text-emerald-500" />
                                          ) : (
                                            <X className="h-5 w-5 text-gray-300 dark:text-white/20" />
                                          )
                                        ) : (
                                          <span className="text-gray-700 font-medium text-sm dark:text-white/70">{String(value)}</span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}