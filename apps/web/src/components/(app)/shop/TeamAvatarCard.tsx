'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import PriceBadge from './PriceBadge';
import GiftButton from './GiftButton';

type TeamAvatarCardProps = {
  name: string;
  image: string;
  price: string;
  onClick: () => void;
  onGiftClick: (e: React.MouseEvent) => void;
};

const PRICE_PANEL_VARIANTS = {
  rest: { opacity: 0, scale: 0.9, height: 0, marginTop: 0 },
  hover: { opacity: 1, scale: 1, height: 'auto', marginTop: 8 },
};

const PRICE_PANEL_TRANSITION = { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const };

export default function TeamAvatarCard({ name, image, price, onClick, onGiftClick }: TeamAvatarCardProps) {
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
        <p className="text-sm font-semibold uppercase tracking-wide text-gray-700 dark:text-white/80">{name}</p>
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
