'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Gift } from 'lucide-react';
import Image from 'next/image';
import { childVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

const rewardTiers = [
  {
    tier: 'FREE',
    rewards: [
      { id: 1, name: '5 Snipes', coins: 5, claimed: false, level: 1 },
      { id: 3, name: '1 Anti-Snipes', coins: 1, claimed: false, level: 3 },
      { id: 5, name: '1 Stickers', coins: 1, claimed: false, level: 5 },
      { id: 7, name: '5 Snipes', coins: 5, locked: true, level: 7 },
      { id: 9, name: '2 Anti-Snipes', coins: 2, locked: true, level: 9 },
      { id: 11, name: '1 Stickers', coins: 1, locked: true, level: 11 },
      { id: 13, name: '1 Protect Streak', coins: 1, locked: true, level: 13 },
      { id: 15, name: '1 Team Avatar', coins: 1, locked: true, level: 15, iconUrl: '/Avatars/Battle Pass/Tier 14 Team avatar.png' },
      { id: 17, name: '1 Protect Streak', coins: 1, locked: true, level: 17 },
      { id: 19, name: 'Violet Name Color', coins: 0, locked: true, level: 19 },
      { id: 21, name: '0,50', coins: 0, locked: true, level: 21 },
      { id: 23, name: '15 Snipes', coins: 15, locked: true, level: 23 },
      { id: 25, name: '1 Avatar', coins: 1, locked: true, level: 25, iconUrl: '/Avatars/Battle Pass/Tier 25.png' },
    ],
  },
  {
    tier: 'PREMIUM',
    rewards: [
      { id: 2, name: '1 Avatar', coins: 1, locked: true, level: 2, iconUrl: '/Avatars/Battle Pass/Tier 2.png' },
      { id: 4, name: '1', coins: 1, locked: true, level: 4 },
      { id: 6, name: '1 Protect Streak', coins: 1, locked: true, level: 6 },
      { id: 8, name: '0,50', coins: 0, locked: true, level: 8 },
      { id: 10, name: '1 Avatar', coins: 1, locked: true, level: 10, iconUrl: '/Avatars/Battle Pass/Tier 10.png' },
      { id: 12, name: '1 Reset Stats', coins: 1, locked: true, level: 12 },
      { id: 14, name: '1 Avatar Orbit', coins: 1, locked: true, level: 14 },
      { id: 16, name: 'Holographic Pseudo', coins: 0, locked: true, level: 16 },
      { id: 18, name: '10 Snipes', coins: 10, locked: true, level: 18 },
      { id: 20, name: '1', coins: 1, locked: true, level: 20 },
      { id: 22, name: '1 Avatar', coins: 1, locked: true, level: 22, iconUrl: '/Avatars/Battle Pass/Tier 22.png' },
      { id: 24, name: '5 Anti-Snipes', coins: 5, locked: true, level: 24 },
    ],
  },
];

export function BattlePassRewardsSection() {
  const [claimedRewards, setClaimedRewards] = useState<number[]>([]);

  const handleClaim = (rewardId: number) => {
    setClaimedRewards((prev) => (prev.includes(rewardId) ? prev : [...prev, rewardId]));
  };

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">Exclusive Battle Pass rewards</h2>
        <p className="mt-3 text-base text-gray-600">Claim rewards as you level up. Premium unlocks double the loot.</p>
      </motion.div>

      <div className="space-y-6">
        {rewardTiers.map((tier) => (
          <div key={tier.tier} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${tier.tier === 'PREMIUM' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}>
                {tier.tier}
              </span>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-purple-300 scrollbar-track-purple-50">
              {tier.rewards.map((reward) => {
                const isClaimed = claimedRewards.includes(reward.id);
                return (
                  <motion.div
                    key={reward.id}
                    whileHover={{ scale: 1.05, y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className={`flex min-w-[160px] flex-col items-center rounded-2xl border-2 p-6 shadow-lg transition-all ${
                      reward.locked 
                        ? 'border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100' 
                        : isClaimed 
                        ? 'border-green-300 bg-gradient-to-br from-green-50 to-green-100' 
                        : 'border-purple-300 bg-gradient-to-br from-purple-50 to-purple-100'
                    }`}
                  >
                    <span className="mb-2 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-gray-600 shadow-sm">
                      Lvl {reward.level}
                    </span>
                    <div className="my-3 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md overflow-hidden ring-2 ring-white/50">
                      {'iconUrl' in reward && reward.iconUrl ? (
                        <Image 
                          src={reward.iconUrl} 
                          alt={reward.name} 
                          width={64} 
                          height={64} 
                          className="h-16 w-16 rounded-full object-cover" 
                        />
                      ) : reward.locked ? (
                        <Lock className="h-7 w-7 text-gray-400" />
                      ) : (
                        <Gift className="h-7 w-7 text-purple-600" />
                      )}
                    </div>
                    <span className="text-center text-sm font-bold text-gray-900 min-h-[40px] flex items-center">
                      {reward.name}
                    </span>
                    {!reward.locked && !isClaimed && (
                      <button
                        onClick={() => handleClaim(reward.id)}
                        className="mt-3 w-full rounded-full bg-gradient-to-r from-purple-600 to-purple-700 px-4 py-2 text-sm font-semibold text-white shadow-md hover:shadow-lg transition-all"
                      >
                        Claim
                      </button>
                    )}
                    {isClaimed && (
                      <span className="mt-3 w-full rounded-full bg-green-600 px-4 py-2 text-center text-sm font-semibold text-white">
                        ✓ Claimed
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
