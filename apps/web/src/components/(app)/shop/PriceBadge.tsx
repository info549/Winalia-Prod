'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { CSSProperties } from 'react';

type PriceBadgeProps = {
  price: string;
  className?: string;
};

const PRICE_BADGE_CLASS = 'flex w-full max-w-[220px] items-center justify-center gap-1.5 rounded-full border border-white/30 px-5 py-1.5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm';

const PRICE_BADGE_STYLE = { 
  background: 'linear-gradient(90deg, #8b5bff 0%, #a043ff 50%, #d85bb0 100%)',
  boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.15)'
} as CSSProperties;

const COIN_ICON_VARIANTS = {
  rest: { rotate: 0, scale: 1, opacity: 0 },
  hover: { rotate: [0, -10, 10, 0], scale: [1, 1.1, 1.1, 1], opacity: 1 },
};

const COIN_TRANSITION = { duration: 0.5, ease: 'easeInOut' as const, delay: 0.1 };

export default function PriceBadge({ price, className }: PriceBadgeProps) {
  return (
    <div className={className ?? PRICE_BADGE_CLASS} style={PRICE_BADGE_STYLE}>
      <motion.img
        src="/Icons & Currencies/PNG/W-Coins-icon.png"
        alt=""
        width={20}
        height={20}
        style={{ width: 20, height: 20, minWidth: 20, minHeight: 20 }}
        className="flex-shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
        variants={COIN_ICON_VARIANTS}
        transition={COIN_TRANSITION}
      />
      <span className="text-xs font-bold tracking-wide">{price}</span>
    </div>
  );
}
