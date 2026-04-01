'use client';

import { motion } from 'framer-motion';
import DecorationPreview, { type DecorationVariant } from './DecorationPreview';
import PriceBadge from './PriceBadge';
import GiftButton from './GiftButton';

type DecorationCardProps = {
  name: string;
  variant: DecorationVariant;
  price: string;
  onClick: () => void;
  onGiftClick: (e: React.MouseEvent) => void;
};

const PRICE_PANEL_VARIANTS = {
  rest: { opacity: 0, scale: 0.9, height: 0, marginTop: 0 },
  hover: { opacity: 1, scale: 1, height: 'auto', marginTop: 8 },
};

const PRICE_PANEL_TRANSITION = { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const };

export default function DecorationCard({ name, variant, price, onClick, onGiftClick }: DecorationCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col items-center gap-3 text-center"
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      aria-label={`Purchase ${name} decoration for ${price}`}
    >
      <div className="relative flex aspect-square w-full items-center justify-center">
        <DecorationPreview variant={variant} />
        <GiftButton onClick={onGiftClick} ariaLabel={`Send ${name} as gift`} />
      </div>
      <motion.div
        variants={PRICE_PANEL_VARIANTS}
        transition={PRICE_PANEL_TRANSITION}
        className="pointer-events-none flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <PriceBadge price={price} />
      </motion.div>
      <p className="text-sm font-semibold uppercase tracking-wide text-gray-700 dark:text-white/90">{name}</p>
    </motion.button>
  );
}
