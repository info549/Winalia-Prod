'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

type NameColorCardProps = {
  colorHex: string;
  price: string;
  onClick: () => void;
};

function getContrastTextColor(hex: string) {
  const normalized = hex.replace('#', '');
  const value = normalized.length === 3
    ? normalized
        .split('')
        .map((char) => char + char)
        .join('')
    : normalized.padEnd(6, '0');
  const r = parseInt(value.slice(0, 2), 16) / 255;
  const g = parseInt(value.slice(2, 4), 16) / 255;
  const b = parseInt(value.slice(4, 6), 16) / 255;
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.6 ? '#05060d' : '#fefefe';
}

export default function NameColorCard({ colorHex, price, onClick }: NameColorCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      aria-label={`Purchase ${colorHex} name color for ${price}`}
    >
      <div
        className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl px-4 text-sm font-semibold uppercase tracking-wide shadow-[0_12px_24px_rgba(0,0,0,0.3)] transition-shadow duration-200 hover:shadow-[0_16px_32px_rgba(0,0,0,0.4)]"
        style={{
          background: colorHex,
          color: getContrastTextColor(colorHex),
        }}
      >
        <span className="flex items-center gap-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]">
          {price}
          <Image
            src="/Icons & Currencies/PNG/W-Coins-icon.png"
            alt=""
            width={20}
            height={20}
            style={{ width: 20, height: 20, minWidth: 20, minHeight: 20 }}
            className="flex-shrink-0 object-contain"
            loading="lazy"
            aria-hidden="true"
            unoptimized
          />
        </span>
      </div>
    </motion.button>
  );
}
