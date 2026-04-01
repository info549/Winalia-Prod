'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import PriceBadge from './PriceBadge';
import GiftButton from './GiftButton';

type TokenCardProps = {
  name: string;
  image?: string;
  price: string;
  tag?: string;
  onClick: () => void;
  onGiftClick: (e: React.MouseEvent) => void;
  isSoldOut?: boolean;
};

const PRICE_PANEL_VARIANTS = {
  rest: { opacity: 0, scale: 0.9, height: 0, marginTop: 0 },
  hover: { opacity: 1, scale: 1, height: 'auto', marginTop: 8 },
};

const PRICE_PANEL_TRANSITION = { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const };

export default function TokenCard({ name, image, price, tag, onClick, onGiftClick, isSoldOut = false }: TokenCardProps) {
  return (
    <motion.div
      className={`flex w-full flex-col gap-3 text-center cursor-pointer ${
        isSoldOut ? 'opacity-60' : ''
      }`}
      initial="rest"
      animate="rest"
      whileHover={isSoldOut ? undefined : "hover"}
      whileTap={isSoldOut ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={isSoldOut ? undefined : onClick}
      role={isSoldOut ? "status" : "button"}
      tabIndex={isSoldOut ? -1 : 0}
      onKeyDown={(e) => {
        if (!isSoldOut && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={isSoldOut ? `${name} - Sold Out` : `Purchase ${name} for ${price}`}
    >
      <div className={`relative aspect-square w-full overflow-hidden rounded-2xl border transition-all duration-200 ${
        isSoldOut
          ? 'border-gray-200 bg-gray-100 dark:border-white/5 dark:bg-[#0a0d18]'
          : 'border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 hover:border-gray-300 dark:border-white/10 dark:from-[#111326] dark:to-[#0d1020] dark:hover:border-white/20'
      }`}>
        {image ? (
          <Image
            src={image}
            alt={name}
            width={160}
            height={160}
            className="h-full w-full object-contain p-4"
            loading="lazy"
            quality={85}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-gray-400 dark:text-white/40" role="status">
            Soon
          </div>
        )}
        {isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
              Sold Out
            </span>
          </div>
        )}
        {!isSoldOut && <GiftButton onClick={onGiftClick} ariaLabel={`Send ${name} as gift`} />}
        {tag && (
          <span className="absolute bottom-2 left-2 rounded-full bg-winalia-violet/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg">
            {tag}
          </span>
        )}
      </div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm font-semibold tracking-wide text-gray-700 dark:text-white/90">{name}</p>
      </div>
      {!isSoldOut && (
        <motion.div
          variants={PRICE_PANEL_VARIANTS}
          transition={PRICE_PANEL_TRANSITION}
          className="pointer-events-none flex w-full justify-center overflow-hidden"
          aria-hidden="true"
        >
          <PriceBadge price={price} />
        </motion.div>
      )}
    </motion.div>
  );
}
