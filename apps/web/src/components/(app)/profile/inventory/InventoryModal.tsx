import { motion } from 'framer-motion';
import Image from 'next/image';
import type { InventoryItem } from '@/types/inventory';

const RARITY_COLORS = {
  common: 'from-gray-400 to-gray-500',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-400 to-purple-600',
  legendary: 'from-amber-400 to-amber-600',
};

const RARITY_BG = {
  common: 'bg-gray-100 dark:bg-gray-800/30',
  rare: 'bg-blue-50 dark:bg-blue-900/20',
  epic: 'bg-purple-50 dark:bg-purple-900/20',
  legendary: 'bg-amber-50 dark:bg-amber-900/20',
};

interface InventoryModalProps {
  item: InventoryItem | null;
  isUsing: boolean;
  onClose: () => void;
  onUse: (id: string) => void;
}

export function InventoryModal({ item, isUsing, onClose, onUse }: InventoryModalProps) {
  if (!item) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inventory-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md overflow-hidden rounded-2xl border-2 ${RARITY_BG[item.rarity]} p-6 shadow-2xl ${
          item.rarity === 'legendary' ? 'border-amber-400' : 'border-gray-200 dark:border-white/10'
        }`}
      >
        <div className="flex items-start justify-between">
          <div className={`rounded-full bg-gradient-to-r ${RARITY_COLORS[item.rarity]} px-3 py-1 text-xs font-bold uppercase tracking-wide text-white`}>
            {item.rarity}
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-gray-200 p-1.5 text-gray-600 transition-colors hover:bg-gray-300 dark:bg-white/10 dark:text-white/60 dark:hover:bg-white/20"
            aria-label="Close modal"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center text-center">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.name}
              width={128}
              height={128}
              className={`h-32 w-32 object-contain ${item.category === 'avatar' ? 'rounded-full border border-white/20 shadow-inner' : ''}`}
            />
          ) : item.iconImage ? (
            <Image
              src={item.iconImage}
              alt={item.name}
              width={128}
              height={128}
              className={`h-32 w-32 object-contain ${item.category === 'avatar' ? 'rounded-full border border-white/20 shadow-inner' : ''}`}
            />
          ) : (
            <span className="text-2xl font-bold text-white">W</span>
          )}

          <h2 id="inventory-modal-title" className="mt-4 text-xl font-bold text-gray-900 dark:text-white">{item.name}</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-white/70">{item.description}</p>

          <div className="mt-4 w-full rounded-xl bg-white/50 p-3 dark:bg-black/20">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/50">Quantity</p>
            <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">{item.quantity}</p>
          </div>

          {item.usable && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isUsing}
              onClick={() => {
                onUse(item.id);
                onClose();
              }}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose py-3 text-sm font-semibold text-white shadow-lg transition-shadow hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isUsing ? 'Using...' : `Use ${item.name}`}
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}