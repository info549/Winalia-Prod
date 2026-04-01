'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, AlertCircle } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import Image from 'next/image';
import { useInventory } from '@/hooks/(app)/inventory/useInventory';
import { useUseInventoryItem } from '@/hooks/(app)/inventory/useUseInventoryItem';
import type { InventoryItem } from '@/types/inventory';
import { InventoryCard } from './InventoryCard';
import { InventoryModal } from './InventoryModal';
import { GridSkeleton } from './InventorySkeleton';

type InventoryCategory = 'all' | 'tokens' | 'cosmetics' | 'avatars' | 'decorations';

const CATEGORY_FILTERS: { id: InventoryCategory; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'cosmetics', label: 'Cosmetics' },
  { id: 'avatars', label: 'Avatars' },
  { id: 'decorations', label: 'Decorations' },
];

export default function InventoryClient() {
  const variants = useAccessibleVariants();
  
  // TODO: Replace with actual user ID from Supabase auth context
  // Example: const { user } = useSupabaseAuth(); const userId = user?.id;
  const userId = 'current-user-id';
  
  const { items, isLoading, error, refresh } = useInventory(userId);
  const { useItem, isUsing, error: useError } = useUseInventoryItem(userId);
  
  const [selectedCategory, setSelectedCategory] = useState<InventoryCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  const filteredItems = items.filter((item) => {
    const matchesCategory = 
      selectedCategory === 'all' || 
      (selectedCategory === 'tokens' && item.category === 'token') ||
      (selectedCategory === 'cosmetics' && item.category === 'cosmetic') ||
      (selectedCategory === 'avatars' && item.category === 'avatar') ||
      (selectedCategory === 'decorations' && item.category === 'decoration');
    
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  return (
    <motion.div
      id="profile-panel-inventory"
      role="tabpanel"
      aria-labelledby="profile-tab-inventory"
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5 sm:space-y-6"
    >
      {/* Header */}
      <motion.div variants={variants.fadeInUp(8)}>
        <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="flex flex-col gap-4">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">Inventory</h1>
            <p className="text-sm text-gray-600 dark:text-white/70">
              Manage your tokens, cosmetics, and rewards
            </p>
          </div>
        </section>
      </motion.div>

      {/* Search & Filters */}
      <motion.div variants={variants.fadeInUp(10)}>
        <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/50" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-winalia-violet focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = selectedCategory === filter.id;
              return (
                <motion.button
                  key={filter.id}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCategory(filter.id as InventoryCategory)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'border-winalia-violet bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-md'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10'
                  }`}
                >
                  {filter.label}
                </motion.button>
              );
            })}
          </div>
        </section>
      </motion.div>

      {/* Error State */}
      {error && (
        <motion.div variants={variants.fadeInUp(11)} className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Failed to load inventory</p>
              <p className="mt-1 text-xs text-gray-600 dark:text-white/70">{error.message}</p>
            </div>
            <button
              onClick={() => refresh()}
              className="rounded-lg bg-red-500/20 px-4 py-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-red-500/30 dark:text-white"
            >
              Retry
            </button>
          </div>
        </motion.div>
      )}

      {/* Use Error State */}
      {useError && (
        <motion.div variants={variants.fadeInUp(11)} className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-amber-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">Failed to use item</p>
              <p className="mt-1 text-xs text-gray-600 dark:text-white/70">{useError.message}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Inventory Grid */}
      <motion.div variants={variants.fadeInUp(12)}>
        <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          {isLoading ? (
            <GridSkeleton count={6} />
          ) : filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Image
                src="/logo.png"
                alt="Inventory empty"
                width={64}
                height={64}
                className="h-16 w-16 opacity-30"
              />
              <p className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">No items found</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-white/60">
                {searchQuery ? 'Try adjusting your search' : 'Your inventory is empty'}
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  transition={{ delay: index * 0.05 }}
                >
                  <InventoryCard
                    item={item}
                    isSelected={selectedItem?.id === item.id}
                    isUsing={isUsing}
                    onSelect={setSelectedItem}
                    onUse={useItem}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </motion.div>

      {/* Item Detail Modal */}
      <InventoryModal
        item={selectedItem}
        isUsing={isUsing}
        onClose={() => setSelectedItem(null)}
        onUse={useItem}
      />
    </motion.div>
  );
}