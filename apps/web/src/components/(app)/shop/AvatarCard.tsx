'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import PriceBadge from './PriceBadge';
import GiftButton from './GiftButton';

type AvatarRarity = 'Epic' | 'Legendary' | 'Mythical';

type AvatarCardProps = {
  name: string;
  image: string;
  rarity: AvatarRarity;
  price: string;
  onClick: () => void;
  onGiftClick: (e: React.MouseEvent) => void;
};

const RARITY_COLOR_MAP: Record<AvatarRarity, string> = {
  Legendary: 'text-amber-600 dark:text-amber-300',
  Epic: 'text-purple-600 dark:text-purple-300',
  Mythical: 'text-pink-600 dark:text-pink-300',
};

const PRICE_PANEL_VARIANTS = {
  rest: { opacity: 0, scale: 0.9, height: 0, marginTop: 0 },
  hover: { opacity: 1, scale: 1, height: 'auto', marginTop: 8 },
};

const PRICE_PANEL_TRANSITION = { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const };

export default function AvatarCard({ name, image, rarity, price, onClick, onGiftClick }: AvatarCardProps) {
  return (
    <motion.div
      className="flex w-full flex-col items-center gap-3 text-center cursor-pointer"
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Purchase ${name} for ${price}`}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 transition-all duration-200 hover:border-gray-300 dark:border-white/10 dark:bg-transparent dark:hover:border-white/20">
        <Image
          src={image}
          alt={name}
          width={140}
          height={140}
          className="h-full w-full object-contain"
          loading="lazy"
          quality={85}
        />
        <GiftButton onClick={onGiftClick} ariaLabel={`Send ${name} as gift`} />
      </div>
      <div className="flex w-full flex-col items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-black uppercase tracking-wide dark:bg-white/5 ${
            RARITY_COLOR_MAP[rarity]
          }`}
        >
          {rarity}
        </span>
        <motion.div
          variants={PRICE_PANEL_VARIANTS}
          transition={PRICE_PANEL_TRANSITION}
          className="pointer-events-none flex w-full justify-center overflow-hidden"
          aria-hidden="true"
        >
          <PriceBadge price={price} />
        </motion.div>
      </div>
    </motion.div>
  );
}
