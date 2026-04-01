'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import PriceBadge from './PriceBadge';
import GiftButton from './GiftButton';

type BoostCardProps = {
  name: string;
  image?: string;
  price: string;
  tag?: string;
  onClick: () => void;
  onGiftClick: (e: React.MouseEvent) => void;
};

const PRICE_PANEL_VARIANTS = {
  rest: { opacity: 0, scale: 0.9, height: 0, marginTop: 0 },
  hover: { opacity: 1, scale: 1, height: 'auto', marginTop: 8 },
};

const PRICE_PANEL_TRANSITION = { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const };

export default function BoostCard({ name, image, price, tag, onClick, onGiftClick }: BoostCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col gap-3 text-center"
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      aria-label={`Purchase ${name} for ${price}`}
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 transition-all duration-200 hover:border-gray-300 dark:border-white/10 dark:bg-[#111326] dark:hover:border-white/20">
        {image ? (
          <Image
            src={image}
            alt={name}
            width={140}
            height={140}
            className="h-full w-full object-contain p-2"
            loading="lazy"
            quality={85}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400 dark:text-white/40" role="status">
            Soon
          </div>
        )}
        <GiftButton onClick={onGiftClick} ariaLabel={`Send ${name} as gift`} />
      </div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm font-semibold tracking-wide text-gray-700 dark:text-white/90">{name}</p>
        {tag && (
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-gray-600 dark:bg-white/10 dark:text-white/70">
            {tag}
          </span>
        )}
      </div>
      <motion.div
        variants={PRICE_PANEL_VARIANTS}
        transition={PRICE_PANEL_TRANSITION}
        className="pointer-events-none flex w-full justify-center overflow-hidden"
        aria-hidden="true"
      >
        <PriceBadge price={price} />
      </motion.div>
    </motion.button>
  );
}
