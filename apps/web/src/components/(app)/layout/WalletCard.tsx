'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Upload, Download } from 'lucide-react';

export type WalletCardProps = {
  snipesBalance: number;
  walletBalance: number;
  onOpenDeposit?: () => void;
  onOpenWithdraw?: () => void;
};

export function WalletCard({ snipesBalance, walletBalance, onOpenDeposit, onOpenWithdraw }: WalletCardProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!popoverOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopoverOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [popoverOpen]);

  return (
    <div 
      className="group inline-flex items-center gap-1.5 sm:gap-3 rounded-xl border border-gray-200 bg-white px-2 sm:px-3 py-1.5 sm:py-2 shadow-sm transition-all hover:border-gray-300 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20"
    >
      {/* Snipes Balance */}
      <Link href="/wallet" aria-label="View snipes balance in wallet">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-1.5"
        >
          <Image src="/images/snipe-icon.png" alt="Snipe" width={20} height={20} style={{ width: 20, height: 20, minWidth: 20, minHeight: 20 }} className="flex-shrink-0 object-contain" />
          <span className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{snipesBalance}</span>
        </motion.div>
      </Link>

      {/* Divider */}
      <div className="h-4 sm:h-5 w-px bg-gray-200 dark:bg-white/10" />

      {/* Wallet Balance */}
      <Link href="/wallet" aria-label="View coin balance in wallet">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-1 sm:gap-1.5"
        >
          <Image src="/Icons & Currencies/PNG/W-Coins-icon.png" alt="Winalia coin" width={20} height={20} style={{ width: 20, height: 20, minWidth: 20, minHeight: 20 }} className="flex-shrink-0 object-contain" unoptimized />
          <span className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
            <span className="hidden sm:inline">{walletBalance.toFixed(2)}</span>
            <span className="sm:hidden">{Math.floor(walletBalance)}</span>
          </span>
        </motion.div>
      </Link>

      {/* Divider */}
      <div className="h-4 sm:h-5 w-px bg-gray-200 dark:bg-white/10" />

      {/* Top Up Button with Popover */}
      <div className="relative" ref={popoverRef}>
        <motion.button
          type="button"
          aria-label="Deposit or withdraw funds"
          aria-expanded={popoverOpen}
          aria-haspopup="true"
          onClick={(e) => {
            e.stopPropagation();
            setPopoverOpen((prev) => !prev);
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-sm transition-shadow hover:shadow-md"
        >
          <Plus className="h-3.5 w-3.5" />
        </motion.button>

        <AnimatePresence>
          {popoverOpen && (
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              role="menu"
              className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#12141f]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setPopoverOpen(false);
                  onOpenDeposit?.();
                }}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:text-white/80 dark:hover:bg-white/5"
              >
                <Upload className="h-4 w-4 text-emerald-500" />
                Deposit
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setPopoverOpen(false);
                  onOpenWithdraw?.();
                }}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:text-white/80 dark:hover:bg-white/5"
              >
                <Download className="h-4 w-4 text-amber-500" />
                Withdraw
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
