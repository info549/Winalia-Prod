'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import WCoinIcon from '@/components/shared/WCoinIcon';
import { useState } from 'react';

type BattlePassCardProps = {
  previewItems: readonly { src: string; alt: string }[];
  price: string;
  rewardCount: number;
};

export default function BattlePassCard({ previewItems, price, rewardCount }: BattlePassCardProps) {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePurchase = async () => {
    setIsPurchasing(true);
    setError(null);

    try {
      const response = await fetch('/api/shop/battle-pass/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          price: parseFloat(price.replace(',', '.')),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Purchase failed');
      }

      // Show success message or redirect
      alert('Battle Pass purchased successfully!');
      // You might want to refresh the page or update state here
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#b35dff] via-[#a043ff] to-[#ff5bb0] p-5 text-white shadow-[0_20px_45px_rgba(137,62,255,0.35)] dark:from-[#b35dff] dark:via-[#a043ff] dark:to-[#ff5bb0]">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <h2 className="text-xl font-semibold sm:text-2xl">Unlock all Battle Pass rewards</h2>
          <p className="mt-1 text-xs text-white/80 sm:text-sm">+{rewardCount} rewards included</p>
          <div className="mt-3 flex items-center gap-2">
            {previewItems.map((item) => (
              <span key={item.alt} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 p-1">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={40}
                  height={40}
                  className="h-full w-full rounded-full object-cover"
                  loading="eager"
                  priority
                />
              </span>
            ))}
            <span className="text-xl font-semibold" aria-hidden="true">…</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {error && (
            <span className="text-xs text-red-200 text-right">{error}</span>
          )}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 text-sm font-semibold text-[#7a1cff] shadow-lg transition-all duration-200 hover:bg-white hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={`Purchase Battle Pass for ${price}`}
            onClick={handlePurchase}
            disabled={isPurchasing}
          >
            <span>{isPurchasing ? 'Purchasing...' : `Purchase for ${price}`}</span>
            {!isPurchasing && <WCoinIcon size={20} />}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
