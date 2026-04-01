'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import { Button } from '@/components/ui/button';

type SnipeCardProps = {
  snipeTokens: number;
};

export default function SnipeCard({ snipeTokens }: SnipeCardProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.div
      variants={variants.cardEntrance}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d] sm:col-span-1 lg:col-span-2"
    >
      <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
        <Image
          src="/images/snipe-icon.png"
          alt="Snipe"
          width={56}
          height={56}
          className="h-14 w-14 object-contain"
        />
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-white/50">Snipe Tokens</p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{snipeTokens}</p>
        </div>
        
        {snipeTokens === 0 && (
          <div className="space-y-2">
            <p className="text-xs text-slate-500 dark:text-white/50">
              No tokens available
            </p>
            <Link href="/shop">
              <Button size="sm" variant="outline" className="text-xs">
                Get Tokens
              </Button>
            </Link>
          </div>
        )}
        
        {snipeTokens > 0 && (
          <p className="text-xs text-slate-500 dark:text-white/50">
            Use to reveal opponent info
          </p>
        )}
      </div>
    </motion.div>
  );
}
