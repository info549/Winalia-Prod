'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useProfileContext } from '@/components/(app)/profile/ProfileContext';
import { useAccessibleVariants } from '@/constants/(app)/animations';

const EFFECTS = ['Gradient Shift', 'Neon Pulse', 'Holographic', 'Cosmic Drift', 'Flame Wave'] as const;

const COLORS = [
  '#a855f7',
  '#ec4899',
  '#22d3ee',
  '#f59e0b',
  '#4ade80',
  '#3b82f6',
  '#ef4444',
  '#ff7eb6',
  '#8b5cf6',
  '#10b981',
  '#f97316',
  '#38bdf8',
];

type NameColorModalProps = {
  onClose: () => void;
  onSave?: (data: { displayName: string; effect: string; color: string }) => void;
};

export default function NameColorModal({ onClose, onSave }: NameColorModalProps) {
  const variants = useAccessibleVariants();
  const { displayName: contextDisplayName } = useProfileContext() as {
    displayName?: string;
  };
  const [displayName] = useState(() => contextDisplayName || 'Your display name');
  const [selectedEffect, setSelectedEffect] = useState<(typeof EFFECTS)[number]>('Gradient Shift');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [previewEffect, setPreviewEffect] = useState<(typeof EFFECTS)[number] | null>(null);
  const [previewColor, setPreviewColor] = useState<string | null>(null);
  const [effectsOpen, setEffectsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [previewText, setPreviewText] = useState('Your display name');
  const colorButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const previewStyle = useMemo(() => {
    const activeColor = previewColor || selectedColor;
    const activeEffect = previewEffect || selectedEffect;
    const hasColor = Boolean(activeColor);
    const base: React.CSSProperties = {
      color: hasColor ? activeColor : '#ffffff',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: hasColor ? 'transparent' : '#ffffff',
    };
    
    if (!hasColor) return base;

    switch (activeEffect) {
      case 'Gradient Shift':
        base.backgroundImage = `linear-gradient(90deg, ${activeColor}, #ffffff, ${activeColor})`;
        base.backgroundSize = '200% 100%';
        break;
      case 'Neon Pulse':
        base.color = activeColor;
        base.WebkitTextFillColor = activeColor;
        base.textShadow = `0 0 20px ${activeColor}, 0 0 40px ${activeColor}`;
        break;
      case 'Holographic':
        base.backgroundImage = `linear-gradient(45deg, ${activeColor}, #ffffff, ${activeColor}, #ffffff)`;
        base.backgroundSize = '300% 300%';
        break;
      case 'Cosmic Drift':
        base.backgroundImage = `linear-gradient(135deg, ${activeColor} 0%, #ffffff 50%, ${activeColor} 100%)`;
        base.backgroundSize = '200% 200%';
        break;
      case 'Flame Wave':
        base.backgroundImage = `linear-gradient(180deg, ${activeColor}, #ff6b35, ${activeColor})`;
        base.backgroundSize = '100% 200%';
        break;
      default:
        break;
    }
    return base;
  }, [previewColor, selectedColor, previewEffect, selectedEffect]);

  const previewAnimate = useMemo(() => {
    const activeColor = previewColor || selectedColor;
    const activeEffect = previewEffect || selectedEffect;
    if (!activeColor) return undefined;
    
    switch (activeEffect) {
      case 'Gradient Shift':
        return {
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          transition: { repeat: Infinity, duration: 3, ease: 'linear' },
        };
      case 'Neon Pulse':
        return {
          textShadow: [
            `0 0 20px ${activeColor}, 0 0 40px ${activeColor}`,
            `0 0 30px ${activeColor}, 0 0 60px ${activeColor}`,
            `0 0 20px ${activeColor}, 0 0 40px ${activeColor}`,
          ],
          transition: { repeat: Infinity, duration: 1.5, ease: 'easeInOut' },
        };
      case 'Holographic':
        return {
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          transition: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
        };
      case 'Cosmic Drift':
        return {
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          transition: { repeat: Infinity, duration: 3.5, ease: 'easeInOut' },
        };
      case 'Flame Wave':
        return {
          backgroundPosition: ['50% 0%', '50% 100%', '50% 0%'],
          transition: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        };
      default:
        return undefined;
    }
  }, [previewColor, selectedColor, previewEffect, selectedEffect]);

  useEffect(() => {
    if (hasInteracted || displayName.trim().length > 0) {
      setPreviewText(displayName.trim() || 'Your display name');
    }
  }, [displayName, selectedColor, selectedEffect, hasInteracted]);

  const handleColorKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { key } = event;
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(key)) return;
    const buttons = colorButtonsRef.current.filter(Boolean) as HTMLButtonElement[];
    if (!buttons.length) return;
    const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const cols = 5; // mobile base
    const delta =
      key === 'ArrowRight'
        ? 1
        : key === 'ArrowLeft'
          ? -1
          : key === 'ArrowDown'
            ? cols
            : -cols;
    const nextIndex = currentIndex >= 0 ? (currentIndex + delta + buttons.length) % buttons.length : 0;
    event.preventDefault();
    buttons[nextIndex]?.focus();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Change name color"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md dark:bg-black/60"
      onClick={() => {
        onClose();
        setPreviewEffect(null);
        setPreviewColor(null);
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.3 }}
        className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-br dark:from-[#131b36] dark:to-[#0a0f1d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">Customize Name Color</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-white/60">Choose an effect and color to personalize your display name.</p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-gray-200 p-2 text-gray-600 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10"
            onClick={() => {
              onClose();
              setPreviewEffect(null);
              setPreviewColor(null);
            }}
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-700 dark:text-white/70">Effect</label>
            <div className="relative">
              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
                onClick={() => setEffectsOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={effectsOpen}
              >
                {previewEffect || selectedEffect}
                <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500 dark:text-white/60" aria-hidden />
              </motion.button>
              {effectsOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-20 mt-1 w-full rounded-xl border border-gray-200 bg-white p-1 shadow-xl dark:border-white/10 dark:bg-[#0c1022]"
                >
                  {EFFECTS.map((effect) => (
                    <motion.button
                      key={effect}
                      type="button"
                      whileHover={{ x: 2 }}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        (previewEffect || selectedEffect) === effect ? 'bg-gray-200 text-gray-900 dark:bg-white/10 dark:text-white' : 'text-gray-700 hover:bg-gray-100 dark:text-white/80 dark:hover:bg-white/5'
                      }`}
                      onClick={() => {
                        setPreviewEffect(effect);
                        setEffectsOpen(false);
                        setHasInteracted(true);
                      }}
                    >
                      {effect}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-700 dark:text-white/70">Color</label>
            <div
              className="grid grid-cols-4 gap-3 sm:grid-cols-6"
              role="grid"
              aria-label="Select a color"
              onKeyDown={handleColorKeyDown}
            >
              {COLORS.map((color) => (
                <motion.button
                  key={color}
                  type="button"
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setPreviewColor(color);
                    setHasInteracted(true);
                  }}
                  ref={(el) => {
                    colorButtonsRef.current[COLORS.indexOf(color)] = el;
                  }}
                  className={`relative h-12 w-full rounded-xl border-2 transition-all duration-200 ${
                    previewColor === color ? 'border-white shadow-lg shadow-white/30 ring-2 ring-white/50 dark:ring-white/30' : 'border-gray-300 shadow-md dark:border-white/10'
                  }`}
                  style={{ background: color }}
                  aria-label={`Select color ${color}`}
                  role="gridcell"
                >
                  {previewColor === color && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="absolute -right-1 -top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose text-xs font-bold text-white shadow-lg ring-2 ring-white dark:ring-white/60"
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-100 p-5 dark:border-white/10 dark:bg-white/5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-white/60">Live Preview</p>
            <motion.p
              className="mt-3 text-center text-2xl font-bold"
              style={hasInteracted && (previewColor || selectedColor) ? previewStyle : { color: '#9ca3af' }}
              key={`${previewEffect || selectedEffect}-${previewColor || selectedColor}-${previewText}`}
              animate={previewAnimate || { opacity: 1, scale: [1, 1.02, 1] }}
              transition={previewAnimate ? previewAnimate.transition : { duration: 0.2 }}
            >
              {previewText}
            </motion.p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-gray-600 dark:text-white/60">
              {previewColor && previewEffect ? (
                <span className="font-medium text-gray-900 dark:text-white">Style selected - click confirm to apply</span>
              ) : (
                <span>Choose an effect and color to customize your name</span>
              )}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-xl bg-gray-200 px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 sm:w-auto"
                onClick={() => {
                  onClose();
                  setPreviewEffect(null);
                  setPreviewColor(null);
                }}
              >
                Cancel
              </motion.button>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link
                  href="/shop/premium"
                  className="block w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2.5 text-center text-sm font-semibold text-white shadow-md transition-shadow hover:shadow-lg"
                  onClick={() => {
                    onClose();
                    setPreviewEffect(null);
                    setPreviewColor(null);
                  }}
                  aria-label="Go to Premium shop"
                >
                  Go to Shop
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
