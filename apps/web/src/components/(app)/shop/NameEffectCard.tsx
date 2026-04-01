'use client';

import { motion } from 'framer-motion';
import type { CSSProperties } from 'react';
import PriceBadge from './PriceBadge';

type NameEffectType = 'Gradient Shift' | 'Neon Pulse' | 'Holographic' | 'Cosmic Drift' | 'Flame Wave';

type NameEffectCardProps = {
  effectName: NameEffectType;
  effectColor: string;
  price: string;
  onClick: () => void;
};

const PRICE_PANEL_VARIANTS = {
  rest: { opacity: 0, scale: 0.9, height: 0, marginTop: 0 },
  hover: { opacity: 1, scale: 1, height: 'auto', marginTop: 8 },
};

const PRICE_PANEL_TRANSITION = { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const };

function getEffectPreviewStyle(effect: NameEffectType, color: string): CSSProperties {
  const base: CSSProperties = {
    color,
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  switch (effect) {
    case 'Gradient Shift':
      return {
        ...base,
        backgroundImage: `linear-gradient(90deg, ${color}, #ffffff, ${color})`,
        backgroundSize: '200% 100%',
      };
    case 'Neon Pulse':
      return {
        ...base,
        color,
        WebkitTextFillColor: color,
        textShadow: `0 0 20px ${color}, 0 0 40px ${color}`,
      };
    case 'Holographic':
      return {
        ...base,
        backgroundImage: `linear-gradient(45deg, ${color}, #ffffff, ${color}, #ffffff)`,
        backgroundSize: '300% 300%',
      };
    case 'Cosmic Drift':
      return {
        ...base,
        backgroundImage: `linear-gradient(135deg, ${color} 0%, #ffffff 50%, ${color} 100%)`,
        backgroundSize: '200% 200%',
      };
    case 'Flame Wave':
      return {
        ...base,
        backgroundImage: `linear-gradient(180deg, ${color}, #ff6b35, ${color})`,
        backgroundSize: '100% 200%',
      };
    default:
      return base;
  }
}

function getEffectPreviewAnimation(effect: NameEffectType, color: string) {
  switch (effect) {
    case 'Gradient Shift':
      return {
        animate: { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] },
        transition: { repeat: Infinity, duration: 3, ease: 'linear' },
      };
    case 'Neon Pulse':
      return {
        animate: {
          textShadow: [
            `0 0 20px ${color}, 0 0 40px ${color}`,
            `0 0 30px ${color}, 0 0 60px ${color}`,
            `0 0 20px ${color}, 0 0 40px ${color}`,
          ],
        },
        transition: { repeat: Infinity, duration: 1.5, ease: 'easeInOut' },
      };
    case 'Holographic':
      return {
        animate: { backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] },
        transition: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
      };
    case 'Cosmic Drift':
      return {
        animate: { backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] },
        transition: { repeat: Infinity, duration: 3.5, ease: 'easeInOut' },
      };
    case 'Flame Wave':
      return {
        animate: { backgroundPosition: ['50% 0%', '50% 100%', '50% 0%'] },
        transition: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
      };
    default:
      return {};
  }
}

export default function NameEffectCard({ effectName, effectColor, price, onClick }: NameEffectCardProps) {
  const effectStyle = getEffectPreviewStyle(effectName, effectColor);
  const effectAnimation = getEffectPreviewAnimation(effectName, effectColor);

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
      aria-label={`Purchase ${effectName} name effect for ${price}`}
    >
      <p className="text-sm font-semibold uppercase tracking-wide text-gray-700 dark:text-white/90">{effectName}</p>
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 transition-all duration-200 hover:border-gray-300 hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:hover:bg-white/10">
        <motion.span
          className="block text-lg font-bold"
          style={effectStyle}
          animate={effectAnimation?.animate}
          transition={effectAnimation?.transition}
        >
          Winalia Player
        </motion.span>
      </div>
      <motion.div
        variants={PRICE_PANEL_VARIANTS}
        transition={PRICE_PANEL_TRANSITION}
        className="pointer-events-none flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <PriceBadge price={price} />
      </motion.div>
    </motion.button>
  );
}
