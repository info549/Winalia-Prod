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

interface InventoryCardProps {
  item: InventoryItem;
  isSelected: boolean;
  isUsing: boolean;
  onSelect: (item: InventoryItem) => void;
  onUse: (id: string) => void;
}

export function InventoryCard({ item, isSelected, isUsing, onSelect, onUse }: InventoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.02 }}
      onClick={() => onSelect(item)}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl border-2 p-4 transition-all ${RARITY_BG[item.rarity]} ${
        isSelected
          ? 'border-winalia-violet shadow-lg shadow-winalia-violet/30'
          : 'border-gray-200 hover:border-gray-300 dark:border-white/10 dark:hover:border-white/20'
      }`}
    >
      {/* Rarity Badge */}
      <div className={`absolute right-2 top-2 rounded-full bg-gradient-to-r ${RARITY_COLORS[item.rarity]} px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-md`}>
        {item.rarity}
      </div>

      {/* Quantity Badge */}
      {item.quantity > 1 && (
        <div className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gray-900/80 text-xs font-bold text-white backdrop-blur-sm">
          {item.quantity}
        </div>
      )}

      {/* Icon/Image */}
      <div className="mb-3 flex justify-center">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            width={80}
            height={80}
            className={`h-20 w-20 object-contain ${item.category === 'avatar' ? 'rounded-full border border-white/20 shadow-inner' : ''}`}
          />
        ) : item.iconImage ? (
          <Image
            src={item.iconImage}
            alt={item.name}
            width={80}
            height={80}
            className={`h-20 w-20 object-contain ${item.category === 'avatar' ? 'rounded-full border border-white/20 shadow-inner' : ''}`}
          />
        ) : (
          <span className="text-lg font-bold text-white">W</span>
        )}
      </div>

      {/* Item Info */}
      <div className="text-center">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">{item.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-gray-600 dark:text-white/60">
          {item.description}
        </p>
      </div>

      {/* Use Button */}
      {item.usable && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={isUsing}
          onClick={(e) => {
            e.stopPropagation();
            onUse(item.id);
          }}
          className="mt-3 w-full rounded-lg bg-gradient-to-r from-winalia-violet to-winalia-rose py-2 text-xs font-semibold text-white shadow-md transition-shadow hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isUsing ? 'Using...' : 'Use'}
        </motion.button>
      )}
    </motion.div>
  );
}