'use client';

import { useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Swords, Trophy, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import WCoinIcon from '@/components/shared/WCoinIcon';

export type OngoingMatch = {
  id: string;
  mode: string;
  modeType: 'cash' | 'ranked';
  opponent: string;
  status: 'in_progress' | 'waiting' | 'accepting' | 'victory_declared';
  statusLabel: string;
  timeLeft: string;
  entryFee?: number;
  href: string;
};

export type MobileOngoingMatchesSheetProps = {
  open: boolean;
  onClose: () => void;
  matches: OngoingMatch[];
};

// Mock data for ongoing matches
export const MOCK_ONGOING_MATCHES: OngoingMatch[] = [
  {
    id: 'om-1',
    mode: 'Realistic',
    modeType: 'cash',
    opponent: 'xDarkSniper',
    status: 'in_progress',
    statusLabel: 'In Progress',
    timeLeft: '4:32',
    entryFee: 5,
    href: '/winamatch/1',
  },
  {
    id: 'om-2',
    mode: 'Zone Wars',
    modeType: 'cash',
    opponent: 'ProBuilder99',
    status: 'waiting',
    statusLabel: 'Waiting for opponent',
    timeLeft: '12:08',
    entryFee: 2.5,
    href: '/winamatch/2',
  },
  {
    id: 'om-3',
    mode: 'Ranked 1v1',
    modeType: 'ranked',
    opponent: 'ShadowFN',
    status: 'accepting',
    statusLabel: 'Accept Match',
    timeLeft: '0:47',
    href: '/ranked/3',
  },
];

const STATUS_STYLES: Record<OngoingMatch['status'], { dot: string; text: string; bg: string }> = {
  in_progress: {
    dot: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]',
    text: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
  },
  waiting: {
    dot: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.6)]',
    text: 'text-amber-400',
    bg: 'bg-amber-400/10 border-amber-400/20',
  },
  accepting: {
    dot: 'bg-winalia-rose shadow-[0_0_6px_rgba(201,31,181,0.6)]',
    text: 'text-winalia-rose',
    bg: 'bg-winalia-rose/10 border-winalia-rose/20',
  },
  victory_declared: {
    dot: 'bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.6)]',
    text: 'text-blue-400',
    bg: 'bg-blue-400/10 border-blue-400/20',
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const sheetVariants = {
  hidden: { y: '100%' },
  visible: {
    y: 0,
    transition: { type: 'spring', stiffness: 350, damping: 35 },
  },
  exit: {
    y: '100%',
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 + i * 0.06, duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  }),
};

export default function MobileOngoingMatchesSheet({
  open,
  onClose,
  matches,
}: MobileOngoingMatchesSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  // Focus trap
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !sheetRef.current) return;

      const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      // Focus the close button on open
      requestAnimationFrame(() => firstFocusableRef.current?.focus());
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, handleKeyDown]);

  const content = (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Sheet */}
          <motion.div
            ref={sheetRef}
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Ongoing matches"
            className="fixed inset-x-0 bottom-0 z-[61] max-h-[80vh] overflow-hidden rounded-t-3xl border-t border-gray-200/60 bg-white shadow-[0_-8px_40px_rgba(0,0,0,0.12)] dark:border-white/10 dark:bg-[#0a0e1a] dark:shadow-[0_-8px_40px_rgba(0,0,0,0.5)]"
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="h-1 w-10 rounded-full bg-gray-300 dark:bg-white/20" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet/15 to-winalia-rose/15 dark:from-winalia-violet/20 dark:to-winalia-rose/20">
                  <Swords className="h-4.5 w-4.5 text-winalia-violet" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900 dark:text-white">
                    Ongoing Matches
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-white/50">
                    {matches.length} active {matches.length === 1 ? 'match' : 'matches'}
                  </p>
                </div>
              </div>
              <button
                ref={firstFocusableRef}
                type="button"
                onClick={onClose}
                className="rounded-full border border-gray-200 p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-white/10 dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white"
                aria-label="Close ongoing matches"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Match list */}
            <div className="overflow-y-auto overscroll-contain px-4 pb-6" style={{ maxHeight: 'calc(80vh - 100px)' }}>
              {matches.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 dark:bg-white/5">
                    <Swords className="h-6 w-6 text-gray-400 dark:text-white/30" />
                  </div>
                  <p className="text-sm font-semibold text-gray-600 dark:text-white/60">
                    No ongoing matches
                  </p>
                  <p className="mt-1 text-xs text-gray-400 dark:text-white/30">
                    Join a match to see it here
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {matches.map((match, i) => {
                    const style = STATUS_STYLES[match.status];
                    const ModeIcon = match.modeType === 'ranked' ? Trophy : Swords;

                    return (
                      <motion.div
                        key={match.id}
                        custom={i}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        <Link
                          href={match.href}
                          onClick={onClose}
                          className="group flex items-center gap-3.5 rounded-2xl border border-gray-100 bg-gray-50/80 p-3.5 transition-all hover:border-winalia-violet/20 hover:bg-gray-100/80 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-winalia-violet/20 dark:hover:bg-white/[0.06]"
                        >
                          {/* Mode icon */}
                          <div
                            className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${
                              match.modeType === 'ranked'
                                ? 'bg-winalia-violet/10 dark:bg-winalia-violet/15'
                                : 'bg-winalia-rose/10 dark:bg-winalia-rose/15'
                            }`}
                          >
                            <ModeIcon
                              className={`h-5 w-5 ${
                                match.modeType === 'ranked' ? 'text-winalia-violet' : 'text-winalia-rose'
                              }`}
                            />
                          </div>

                          {/* Match info */}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-bold text-gray-900 dark:text-white">
                                {match.mode}
                              </p>
                              {match.entryFee != null && (
                                <span className="inline-flex flex-shrink-0 items-center gap-0.5 text-xs font-semibold text-gray-500 dark:text-white/50">
                                  {match.entryFee}
                                  <WCoinIcon size={12} />
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 truncate text-xs text-gray-500 dark:text-white/50">
                              vs {match.opponent}
                            </p>
                            <div className="mt-1.5 flex items-center gap-2">
                              {/* Status badge */}
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.bg} ${style.text}`}
                              >
                                <span className={`inline-block h-1.5 w-1.5 rounded-full ${style.dot}`} />
                                {match.statusLabel}
                              </span>
                              {/* Timer */}
                              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-gray-400 dark:text-white/40">
                                <Clock className="h-3 w-3" />
                                {match.timeLeft}
                              </span>
                            </div>
                          </div>

                          {/* Resume arrow */}
                          <ArrowRight className="h-4 w-4 flex-shrink-0 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-winalia-violet dark:text-white/20 dark:group-hover:text-winalia-violet" />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  // Portal to body so it renders above everything
  if (typeof window === 'undefined') return null;
  return createPortal(content, document.body);
}
