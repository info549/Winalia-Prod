import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Share2 } from 'lucide-react';
import WCoinIcon from '@/components/shared/WCoinIcon';

interface ReferralHeroCardProps {
  code: string;
  link: string;
}

export function ReferralHeroCard({ code, link }: ReferralHeroCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('Failed to copy');
    }
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5 shadow-lg dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0f172e] dark:via-[#0a0f1f] dark:to-[#050814] dark:shadow-[0_15px_35px_rgba(5,8,20,0.45)] sm:p-6">
      <div className="text-center">
        <h2 className="mb-1 text-base font-bold text-gray-900 dark:text-white sm:text-lg">Refer your friends!</h2>
        <p className="mb-5 text-xs text-gray-600 dark:text-white/70 sm:text-sm">Earn rewards together when they join</p>
      </div>

      {/* Reward Boxes */}
      <div className="mb-5 flex items-center justify-center gap-3 sm:gap-4">
        {/* Your Reward */}
        <motion.div
          whileHover={{ scale: 1.02, y: -2 }}
          className="flex-1 rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-lg dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0f172e] dark:to-[#0a1022] dark:backdrop-blur-sm"
        >
          <p className="mb-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl inline-flex items-center justify-center gap-1">0.50<WCoinIcon size={28} /></p>
          <p className="text-[11px] font-medium text-gray-600 dark:text-white/80 sm:text-xs">for you</p>
        </motion.div>

        {/* Plus Icon */}
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose shadow-lg sm:h-12 sm:w-12">
          <span className="text-xl font-bold sm:text-2xl">+</span>
        </div>

        {/* Friend Reward */}
        <motion.div
          whileHover={{ scale: 1.02, y: -2 }}
          className="flex-1 rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-lg dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0f172e] dark:to-[#0a1022] dark:backdrop-blur-sm"
        >
          <p className="mb-1 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl inline-flex items-center justify-center gap-1">0.50<WCoinIcon size={28} /></p>
          <p className="text-[11px] font-medium text-gray-600 dark:text-white/80 sm:text-xs">for your friend</p>
          <p className="mt-0.5 text-[9px] italic text-gray-500 dark:text-white/60 sm:text-[10px]">(+ welcome bonus up to 100<WCoinIcon size={14} className="inline" />)</p>
        </motion.div>
      </div>

      {/* Referral Code */}
      <div className="mb-3">
        <div className="mx-auto max-w-sm rounded-xl border border-gray-200 bg-gray-100 px-5 py-3.5 text-center dark:border-white/20 dark:bg-[#0f172e] dark:backdrop-blur-sm">
          <p className="mb-0.5 text-[10px] font-medium tracking-wider text-gray-500 dark:text-white/60">Your referral code</p>
          <p className="font-mono text-xl font-bold tracking-wider text-gray-900 dark:text-white sm:text-2xl">
            {code.toLowerCase()}
          </p>
        </div>
      </div>

      {/* Share Button */}
      <div className="flex justify-center">
        <motion.button
          type="button"
          onClick={handleCopy}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-3 text-xs font-semibold tracking-wide text-white shadow-xl transition hover:shadow-2xl sm:text-sm"
        >
          {copied ? (
            <span className="inline-flex items-center gap-2">
              <Check className="h-5 w-5" />
              Code Copied
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <Share2 className="h-5 w-5" />
              Share Code
            </span>
          )}
        </motion.button>
      </div>
    </section>
  );
}