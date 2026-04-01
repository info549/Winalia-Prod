'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ChevronLeft, ChevronRight, Sparkles, Check } from 'lucide-react';
import Image from 'next/image';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { BattlePassProgress, BattlePassReward } from '@/types/battlePass';

type BattlePassSectionProps = {
  hideCta?: boolean;
  variant?: 'light' | 'dark';
  battlePassData?: {
    progress?: BattlePassProgress;
    rewards?: BattlePassReward[];
  };
  onPageChange?: (page: number) => void;
  isLoading?: boolean;
};

const TOTAL_TIERS = 25;
const CURRENT_USER_TIER = 3;

type TierType = 'free' | 'premium';

interface TierReward {
  tier: number;
  type: TierType;
  reward: string;
  icon: string;
  claimed: boolean;
  locked: boolean;
}

const BATTLE_PASS_TIER_DATA: { type: TierType; reward: string; icon: string }[] = [
  { type: 'free', reward: '5 Snipes', icon: '/Icons & Currencies/PNG/Snipe.png' },
  { type: 'premium', reward: '1 Avatar', icon: '/Avatars/Battle Pass/Tier 2.png' },
  { type: 'free', reward: '1 Anti-Snipes', icon: '/Icons & Currencies/PNG/Anti Snipe.png' },
  { type: 'premium', reward: '1 W-Coin', icon: '/Icons & Currencies/PNG/W-Coins-icon.png' },
  { type: 'free', reward: '1 Stickers', icon: '/Icons & Currencies/PNG/Snipe.png' },
  { type: 'premium', reward: '1 Protect Streak', icon: '/Icons & Currencies/PNG/Protect Streak.png' },
  { type: 'free', reward: '5 Snipes', icon: '/Icons & Currencies/PNG/Snipe.png' },
  { type: 'premium', reward: '0,50 W-Coins', icon: '/Icons & Currencies/PNG/W-Coins-icon.png' },
  { type: 'free', reward: '2 Anti-Snipes', icon: '/Icons & Currencies/PNG/Anti Snipe.png' },
  { type: 'premium', reward: '1 Avatar', icon: '/Avatars/Battle Pass/Tier 10.png' },
  { type: 'free', reward: '1 Stickers', icon: '/Icons & Currencies/PNG/Snipe.png' },
  { type: 'premium', reward: '1 Reset Stats', icon: '/Icons & Currencies/PNG/Reset Stats.png' },
  { type: 'free', reward: '1 Protect Streak', icon: '/Icons & Currencies/PNG/Protect Streak.png' },
  { type: 'premium', reward: '1 Avatar Orbit', icon: '/Icons & Currencies/PNG/W-Coins-icon.png' },
  { type: 'free', reward: '1 Team Avatar', icon: '/Avatars/Battle Pass/Tier 14 Team avatar.png' },
  { type: 'premium', reward: 'Holographic Pseudo', icon: '/Icons & Currencies/PNG/Change Username.png' },
  { type: 'free', reward: '1 Protect Streak', icon: '/Icons & Currencies/PNG/Protect Streak.png' },
  { type: 'premium', reward: '10 Snipes', icon: '/Icons & Currencies/PNG/Snipe.png' },
  { type: 'free', reward: 'Violet Name Color', icon: '/Icons & Currencies/PNG/Change Username.png' },
  { type: 'premium', reward: '1 W-Coin', icon: '/Icons & Currencies/PNG/W-Coins-icon.png' },
  { type: 'free', reward: '0,50 W-Coins', icon: '/Icons & Currencies/PNG/W-Coins-icon.png' },
  { type: 'premium', reward: '1 Avatar', icon: '/Avatars/Battle Pass/Tier 22.png' },
  { type: 'free', reward: '15 Snipes', icon: '/Icons & Currencies/PNG/Snipe.png' },
  { type: 'premium', reward: '5 Anti-Snipes', icon: '/Icons & Currencies/PNG/Anti Snipe.png' },
  { type: 'free', reward: '1 Avatar', icon: '/Avatars/Battle Pass/Tier 25.png' },
];

const buildTierRewards = (total: number, currentTier: number): TierReward[] => {
  return BATTLE_PASS_TIER_DATA.slice(0, total).map((data, i) => {
    const tier = i + 1;
    return {
      tier,
      type: data.type,
      reward: data.reward,
      icon: data.icon,
      claimed: tier < currentTier,
      locked: tier > currentTier,
    };
  });
};

export default function BattlePassSection({ 
  hideCta = false, 
  variant = 'light',
  battlePassData,
  onPageChange,
  isLoading = false,
}: BattlePassSectionProps) {
  const variants = useAccessibleVariants();
  const isDark = variant === 'dark';
  const [currentPage, setCurrentPage] = useState(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const MOBILE_CARD_W = 156;
  const MOBILE_GAP = 12;

  // Extract progress and tiers from battlePassData
  const progress = battlePassData?.progress;
  const tiers = battlePassData?.rewards;

  const scrollMobile = useCallback((dir: 'left' | 'right') => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const amt = MOBILE_CARD_W + MOBILE_GAP;
    el.scrollBy({ left: dir === 'right' ? amt : -amt, behavior: 'smooth' });
  }, []);
  
  // Use provided progress or fallback to constants
  const currentTier = progress?.currentTier ?? CURRENT_USER_TIER;
  const maxTier = progress?.maxTier ?? TOTAL_TIERS;
  const xpCurrent = progress?.xpCurrent ?? 0;
  const xpRequired = progress?.xpRequired ?? 1;
  
  // Use provided tiers or build from constants
  const [tierRewards, setTierRewards] = useState<TierReward[]>(
    tiers ? [] : buildTierRewards(TOTAL_TIERS, CURRENT_USER_TIER)
  );
  
  // Update tier rewards when tiers prop changes
  useEffect(() => {
    if (tiers) {
      // Map BattlePassReward to TierReward format
      const mappedTiers: TierReward[] = tiers.map(reward => ({
        tier: reward.tier,
        type: reward.type,
        reward: reward.name,
        icon: reward.iconUrl || '/Icons & Currencies/PNG/W-Coins-icon.png',
        claimed: reward.claimed,
        locked: !reward.unlocked,
      }));
      setTierRewards(mappedTiers);
    }
  }, [tiers]);
  
  const progressPercent = xpRequired > 0 ? (xpCurrent / xpRequired) * 100 : (currentTier / maxTier) * 100;
  const tiersPerPage = 5;
  const totalPages = Math.ceil((tiers?.length || maxTier) / tiersPerPage);
  
  const displayTiers = tiers ? tierRewards : tierRewards;
  const visibleTiers = displayTiers.slice(
    currentPage * tiersPerPage,
    (currentPage + 1) * tiersPerPage
  );
  
  // Handle page change
  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    onPageChange?.(newPage);
  };

  const handleClaim = (tier: number) => {
    // TODO: Implement claim logic with Supabase
    setTierRewards((prev) =>
      prev.map((t) =>
        t.tier === tier ? { ...t, claimed: true } : t
      )
    );
    console.log('Claiming tier:', tier);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(20)}
      className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-6"
    >
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">
            Battle Pass
          </h2>
        </div>
      </div>

      {/* Navigation Arrows — mobile: scroll carousel, desktop: page grid */}
      <div className="mb-4 flex items-center justify-between">
        <motion.button
          type="button"
          onClick={() => {
            if (typeof window !== 'undefined' && window.innerWidth < 768) {
              scrollMobile('left');
            } else {
              handlePageChange(Math.max(0, currentPage - 1));
            }
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 rounded-xl border border-winalia-violet/20 bg-gradient-to-r from-winalia-violet/10 to-winalia-rose/10 px-3 py-1.5 text-sm font-semibold text-gray-900 transition-all hover:border-winalia-violet/40 hover:shadow-md dark:text-white md:px-4 md:py-2"
          aria-label="Previous"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden md:inline">Previous</span>
        </motion.button>
        <motion.button
          type="button"
          onClick={() => {
            if (typeof window !== 'undefined' && window.innerWidth < 768) {
              scrollMobile('right');
            } else {
              handlePageChange(Math.min(totalPages - 1, currentPage + 1));
            }
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 rounded-xl border border-winalia-violet/20 bg-gradient-to-r from-winalia-violet/10 to-winalia-rose/10 px-3 py-1.5 text-sm font-semibold text-gray-900 transition-all hover:border-winalia-violet/40 hover:shadow-md dark:text-white md:px-4 md:py-2"
          aria-label="Next"
        >
          <span className="hidden md:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>

      {/* Tier Cards */}
      <div className="mb-5">
        {isLoading ? (
          <>
            {/* Mobile skeleton */}
            <div className="flex gap-3 overflow-hidden md:hidden">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-56 w-[156px] shrink-0 animate-pulse rounded-2xl bg-gray-200 dark:bg-white/5" />
              ))}
            </div>
            {/* Desktop skeleton */}
            <div className="hidden gap-3 md:grid md:grid-cols-5">
              {[...Array(tiersPerPage)].map((_, i) => (
                <div key={i} className="h-52 animate-pulse rounded-2xl bg-gray-200 dark:bg-white/5" />
              ))}
            </div>
          </>
        ) : (
          <>
            {/* ── Mobile: horizontal snap carousel (all tiers) ── */}
            <div
              ref={mobileScrollRef}
              className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 snap-x snap-mandatory scroll-smooth md:hidden"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
            >
              {displayTiers.map((tierReward, index) => {
                const isClaimed = tierReward.claimed;
                const isLocked = tierReward.locked;
                const canClaim = !isClaimed && !isLocked;
                const isFree = tierReward.type === 'free';
                return (
                  <motion.div
                    key={`${tierReward.tier}-${tierReward.type}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(index * 0.03, 0.3) }}
                    className="w-[156px] shrink-0 snap-center"
                  >
                    <div className={`relative flex h-full flex-col items-center rounded-2xl border pt-2 pb-3 px-3 shadow-md transition-all ${
                      isClaimed
                        ? 'border-emerald-500/30 bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-900/10 dark:to-[#0a0f1d]'
                        : canClaim
                        ? 'border-winalia-violet/30 bg-gradient-to-b from-white to-gray-50 shadow-lg shadow-winalia-violet/10 dark:from-[#0f1629] dark:to-[#0a0f1d]'
                        : 'border-gray-200 bg-gradient-to-b from-gray-50 to-white dark:border-white/10 dark:from-white/5 dark:to-white/[0.02]'
                    }`}>
                      <div className={`mb-2 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wide shadow-sm ${
                        isFree ? 'bg-gradient-to-r from-blue-400 to-cyan-400 text-white' : 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white'
                      }`}>{isFree ? 'Free' : 'Premium'}</div>
                      <div className={`relative flex h-24 w-24 items-center justify-center rounded-2xl shadow-lg transition-all ${
                        isClaimed
                          ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-emerald-500/40'
                          : canClaim
                          ? 'bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-winalia-violet/40'
                          : 'bg-gradient-to-br from-gray-300 to-gray-400 opacity-40 dark:from-gray-600 dark:to-gray-700'
                      }`}>
                        {isClaimed ? (
                          <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200 }}>
                            <Check className="h-10 w-10 text-white" />
                          </motion.div>
                        ) : (
                          <Image src={tierReward.icon} alt={tierReward.reward} fill className="rounded-2xl object-cover p-1" />
                        )}
                        {canClaim && (
                          <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 rounded-2xl bg-white/20" />
                        )}
                      </div>
                      <p className={`mt-3 text-center text-xs font-bold leading-tight ${
                        isClaimed ? 'text-emerald-600 dark:text-emerald-400' : canClaim ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-white/40'
                      }`}>{tierReward.reward}</p>
                      <div className="mt-2.5 w-full">
                        {isClaimed ? (
                          <div className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-md"><Check className="h-3.5 w-3.5" />Claimed</div>
                        ) : isLocked ? (
                          <div className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-gray-100 px-3 py-1.5 text-[11px] font-semibold text-gray-400 dark:border-white/10 dark:bg-white/5 dark:text-white/40"><Lock className="h-3.5 w-3.5" />Locked</div>
                        ) : (
                          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleClaim(tierReward.tier)} className="w-full rounded-lg bg-gradient-to-r from-winalia-violet to-winalia-rose px-3 py-1.5 text-[11px] font-bold text-white shadow-lg shadow-winalia-violet/30 transition-shadow hover:shadow-xl hover:shadow-winalia-violet/40">Claim</motion.button>
                        )}
                      </div>
                      <span className="mt-1.5 text-[10px] font-bold text-gray-400 dark:text-white/40">Tier {tierReward.tier}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* ── Desktop: paged 5-column grid ── */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="hidden gap-3 md:grid md:grid-cols-5"
              >
                {visibleTiers.map((tierReward, index) => {
                  const isClaimed = tierReward.claimed;
                  const isLocked = tierReward.locked;
                  const canClaim = !isClaimed && !isLocked;
                  const isFree = tierReward.type === 'free';
                  return (
                    <motion.div
                      key={`${tierReward.tier}-${tierReward.type}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex flex-col"
                    >
                      <motion.div
                        whileHover={{ y: isLocked ? 0 : -4, scale: isLocked ? 1 : 1.02 }}
                        className={`relative flex flex-col items-center rounded-2xl border pt-8 pb-3 px-3 shadow-md transition-all ${
                          isClaimed
                            ? 'border-emerald-500/30 bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-900/10 dark:to-[#0a0f1d]'
                            : canClaim
                            ? 'border-winalia-violet/30 bg-gradient-to-b from-white to-gray-50 shadow-lg shadow-winalia-violet/10 dark:from-[#0f1629] dark:to-[#0a0f1d]'
                            : 'border-gray-200 bg-gradient-to-b from-gray-50 to-white dark:border-white/10 dark:from-white/5 dark:to-white/[0.02]'
                        }`}
                      >
                        <div className={`absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wide shadow-sm ${
                          isFree ? 'bg-gradient-to-r from-blue-400 to-cyan-400 text-white' : 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white'
                        }`}>{isFree ? 'Free' : 'Premium'}</div>
                        <div className={`relative flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg transition-all ${
                          isClaimed
                            ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-emerald-500/40'
                            : canClaim
                            ? 'bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-winalia-violet/40'
                            : 'bg-gradient-to-br from-gray-300 to-gray-400 opacity-40 dark:from-gray-600 dark:to-gray-700'
                        }`}>
                          {isClaimed ? (
                            <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200 }}>
                              <Check className="h-9 w-9 text-white" />
                            </motion.div>
                          ) : (
                            <Image src={tierReward.icon} alt={tierReward.reward} fill className="rounded-2xl object-cover p-1" />
                          )}
                          {canClaim && (
                            <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 rounded-2xl bg-white/20" />
                          )}
                        </div>
                        <p className={`mt-3 text-center text-xs font-bold leading-tight ${
                          isClaimed ? 'text-emerald-600 dark:text-emerald-400' : canClaim ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-white/40'
                        }`}>{tierReward.reward}</p>
                        <div className="mt-2.5 w-full">
                          {isClaimed ? (
                            <div className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-md"><Check className="h-3.5 w-3.5" />Claimed</div>
                          ) : isLocked ? (
                            <div className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-gray-200 bg-gray-100 px-3 py-1.5 text-[11px] font-semibold text-gray-400 dark:border-white/10 dark:bg-white/5 dark:text-white/40"><Lock className="h-3.5 w-3.5" />Locked</div>
                          ) : (
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleClaim(tierReward.tier)} className="w-full rounded-lg bg-gradient-to-r from-winalia-violet to-winalia-rose px-3 py-1.5 text-[11px] font-bold text-white shadow-lg shadow-winalia-violet/30 transition-shadow hover:shadow-xl hover:shadow-winalia-violet/40">Claim</motion.button>
                          )}
                        </div>
                        <span className="mt-1.5 text-[10px] font-bold text-gray-400 dark:text-white/40">Tier {tierReward.tier}</span>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>

      {/* Progress Bar */}
      <div className="relative">
        {isLoading ? (
          <div className="h-8 animate-pulse rounded-full bg-gray-200 dark:bg-white/5" />
        ) : (
          <>
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-gray-700 dark:text-white/80">Progress</span>
              <span className="font-bold text-winalia-violet">{Math.round(progressPercent)}%</span>
            </div>
            <div className="relative h-3 overflow-hidden rounded-full bg-gray-200 ring-1 ring-inset ring-gray-300 dark:bg-white/5 dark:ring-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
            className="h-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-winalia-violet bg-[length:200%_100%] shadow-[0_0_16px_rgba(139,92,246,0.6)]"
          >
            <motion.div
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          </motion.div>
          <div
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
            style={{ left: `${progressPercent}%` }}
          >
            <motion.div 
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="relative -ml-2 h-4 w-4 rounded-full border-2 border-white bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-lg shadow-winalia-violet/60 dark:border-black" 
            />
            </div>
          </div>
          </>
        )}
      </div>

      {/* Page Dots — desktop only */}
      {totalPages > 1 && (
        <div className="mt-5 hidden items-center justify-center gap-1.5 md:flex">
          {Array.from({ length: totalPages }).map((_, i) => (
            <motion.button
              key={i}
              onClick={() => handlePageChange(i)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`h-2 rounded-full transition-all ${
                i === currentPage
                  ? 'w-8 bg-gradient-to-r from-winalia-violet to-winalia-rose shadow-md shadow-winalia-violet/40'
                  : 'w-2 bg-gray-300 hover:w-3 hover:bg-gray-400 dark:bg-white/20 dark:hover:bg-white/30'
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}