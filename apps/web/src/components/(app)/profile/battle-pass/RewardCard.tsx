import { motion } from 'framer-motion';
import { Lock, Star, Zap, Gift, Trophy } from 'lucide-react';
import Image from 'next/image';
import type { BattlePassReward } from '@/types/battlePass';

// Icon mapping for fallback when iconUrl not provided
const ICON_MAP: Record<string, typeof Star> = {
  badge: Star,
  coins: Zap,
  avatar: Gift,
  decoration: Trophy,
};

interface RewardCardProps {
  reward: BattlePassReward;
  isClaiming: boolean;
  onClaim: (id: string) => void;
  isPremiumUser: boolean;
}

export function RewardCard({ reward, isClaiming, onClaim, isPremiumUser }: RewardCardProps) {
  const isClaimed = reward.claimed;
  const canClaim = reward.unlocked && !isClaimed && !isClaiming;

  return (
    <motion.div
      key={reward.id}
      whileHover={{ y: -2 }}
      className={`relative flex items-center gap-3 rounded-xl border p-4 shadow-sm transition ${
        reward.unlocked
          ? 'border-winalia-violet/40 bg-winalia-violet/10 text-gray-900 dark:text-white'
          : 'border-gray-200 bg-white text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white'
      }`}
    >
      {reward.premium && !isPremiumUser && (
        <div className="absolute right-2 top-2">
          <Lock className="h-4 w-4 text-amber-400" aria-label="Premium reward" />
        </div>
      )}
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full ${
          reward.unlocked
            ? 'bg-gradient-to-r from-winalia-violet/20 to-winalia-rose/20'
            : 'bg-gray-100 dark:bg-white/10'
        }`}
      >
        {reward.iconUrl ? (
          <Image
            src={reward.iconUrl}
            alt={reward.name}
            width={20}
            height={20}
            className="h-5 w-5 object-contain"
          />
        ) : (() => {
          const Icon = ICON_MAP[reward.variant || 'badge'] || Star;
          return <Icon className={`h-5 w-5 ${reward.unlocked ? 'text-winalia-violet' : 'text-gray-500 dark:text-white/50'}`} />;
        })()}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">{reward.name}</p>
        <p className="text-xs text-gray-600 dark:text-white/60">Tier {reward.tier}</p>
      </div>
      <div className="flex items-center gap-2">
        {isClaimed ? (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">Claimed</span>
        ) : (
          <button
            type="button"
            disabled={!canClaim}
            onClick={() => onClaim(reward.id)}
            aria-busy={isClaiming}
            aria-disabled={!canClaim}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              canClaim
                ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white hover:brightness-110'
                : 'cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-white/5 dark:text-white/50'
            }`}
          >
            {isClaiming ? 'Claiming…' : 'Claim'}
          </button>
        )}
      </div>
    </motion.div>
  );
}