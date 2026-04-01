'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, AlertCircle } from 'lucide-react';
import ModalShell from './ModalShell';

export interface RevealOpponentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  snipesBalance?: number;
  snipeCost?: number;
}

const defaultCost = 1;

export default function RevealOpponentModal({
  isOpen,
  onClose,
  onConfirm,
  snipesBalance = 0,
  snipeCost = defaultCost,
}: RevealOpponentModalProps) {
  const hasEnoughSnipes = snipesBalance >= snipeCost;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      ariaLabel="Reveal opponent modal"
      ariaDescribedBy="reveal-opponent-description"
    >
      <div className="space-y-6 bg-white dark:bg-transparent rounded-2xl">
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-winalia-violet/20 text-winalia-violet">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Use Snipes to Reveal</h2>
            <p id="reveal-opponent-description" className="text-sm text-gray-600 dark:text-white/70">
              Spend a Snipe token to preview the opponent&apos;s player card before accepting the match.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 flex-shrink-0">
              <Image
                src="/images/snipe-icon.png"
                alt="Snipe token"
                fill
                sizes="64px"
                className="object-contain"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between text-sm text-gray-600 dark:text-white/80">
                <span>Available Snipes</span>
                <span className="font-semibold text-gray-900 dark:text-white">{snipesBalance}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-gray-600 dark:text-white/80">
                <span>Reveal cost</span>
                <span className="font-semibold text-winalia-violet">{snipeCost}</span>
              </div>
            </div>
          </div>
          {!hasEnoughSnipes && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-400/40 bg-amber-50 dark:bg-amber-500/10 p-3 text-amber-800 dark:text-amber-100">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold">Not enough Snipes</p>
                <p className="text-xs text-gray-700 dark:text-white/70">
                  Purchase more Snipes in the shop to unlock early reveals.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <motion.button
            whileHover={{ scale: hasEnoughSnipes ? 1.02 : 1 }}
            whileTap={{ scale: hasEnoughSnipes ? 0.98 : 1 }}
            disabled={!hasEnoughSnipes}
            onClick={onConfirm}
            className={`w-full rounded-xl px-5 py-3 text-sm font-bold text-white transition-all ${
              hasEnoughSnipes
                ? 'bg-gradient-to-r from-winalia-rose to-winalia-violet shadow-lg hover:shadow-xl'
                : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-white/50 cursor-not-allowed'
            }`}
          >
            {hasEnoughSnipes ? 'Reveal your opponent' : 'Not enough Snipes'}
          </motion.button>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-gray-300 dark:border-white/15 bg-transparent px-5 py-3 text-sm font-semibold text-gray-600 dark:text-white/80 hover:bg-gray-100 dark:bg-white/5 transition"
          >
            Cancel
          </button>

          {!hasEnoughSnipes && (
            <Link
              href="/shop"
              className="mt-2 inline-flex items-center justify-center rounded-xl border border-winalia-violet/40 bg-winalia-violet/10 px-4 py-2 text-xs font-semibold text-winalia-violet hover:bg-winalia-violet/20"
            >
              Go to Shop
            </Link>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
