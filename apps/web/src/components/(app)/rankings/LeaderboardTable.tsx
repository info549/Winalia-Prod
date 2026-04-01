'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trophy, Star, CheckCircle2 } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { LeaderboardPlayer } from '@/data/mocks/leaderboardMocks';
import { usePlayerProfile } from '@/components/(app)/player-profile/PlayerProfileProvider';
import { buildProfileDataFromLeaderboard } from '@/components/(app)/player-profile/utils';
import WCoinIcon from '@/components/shared/WCoinIcon';

type LeaderboardTableProps = {
  players: LeaderboardPlayer[];
  mode: 'ranked' | 'cash' | 'seasonal';
  currentUserId?: string;
  isLoading?: boolean;
};

export default function LeaderboardTable({
  players,
  mode,
  currentUserId,
  isLoading = false,
}: LeaderboardTableProps) {
  const variants = useAccessibleVariants();
  const isCash = mode === 'cash';
  const { openProfile } = usePlayerProfile();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-20 animate-pulse rounded-2xl bg-white/5"
          />
        ))}
      </div>
    );
  }

  if (players.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#131b36] via-[#0a0f1f] to-[#050814] py-16 text-center">
        <Trophy className="h-12 w-12 text-white/20" />
        <h3 className="mt-4 text-lg font-semibold text-white">No players found</h3>
        <p className="mt-1 text-sm text-white/60">
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="hidden grid-cols-12 gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-white/50 sm:grid">
        <div className="col-span-1">Rank</div>
        <div className="col-span-6">Player</div>
        <div className="col-span-3 text-center">{isCash ? 'Earnings' : 'Rewards'}</div>
        <div className="col-span-2 text-right">{isCash ? 'Matches' : 'Points'}</div>
      </div>

      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {players.map((player, index) => {
          const isCurrentUser = player.userId === currentUserId;

          const profileMode = mode === 'cash' ? 'cash' : 'ranked';
          const profileData = buildProfileDataFromLeaderboard(player);

          return (
            <motion.div
              key={player.userId}
              variants={variants.fadeInUp(index * 0.05)}
              whileHover={{
                y: -4,
                borderColor: 'rgba(116, 20, 255, 0.4)',
                boxShadow: '0 20px 45px -30px rgba(116, 20, 255, 0.55)',
              }}
              className={`relative grid grid-cols-12 items-center gap-3 rounded-2xl border px-4 py-4 shadow-lg transition-all ${
                isCurrentUser
                  ? 'border-winalia-violet/50 bg-gradient-to-br from-winalia-violet/10 via-[#0a0f1f] to-[#050814]'
                  : 'border-white/10 bg-gradient-to-br from-[#131b36] via-[#0a0f1f] to-[#050814]'
              }`}
            >
              <div className="col-span-1 flex items-center">
                {player.rank <= 3 ? (
                  <Trophy
                    className={`h-5 w-5 ${
                      player.rank === 1
                        ? 'text-yellow-500'
                        : player.rank === 2
                          ? 'text-gray-400'
                          : 'text-amber-600'
                    }`}
                  />
                ) : (
                  <span className="text-sm font-semibold text-white/70">{player.rank}</span>
                )}
              </div>

              <div className="col-span-11 flex items-center gap-3 sm:col-span-6">
                <button
                  type="button"
                  onClick={() => openProfile(profileData, profileMode)}
                  className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60"
                >
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-white/20">
                    <Image
                      src={player.avatar}
                      alt={`${player.username} avatar`}
                      width={44}
                      height={44}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-sm font-semibold text-white">{player.username}</span>
                      {player.verified && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-winalia-violet" />
                      )}
                    </div>
                    {player.tier && (
                      <span className="text-xs text-white/50">{player.tier}</span>
                    )}
                  </div>
                </button>
              </div>

              <div className="col-span-6 flex w-full justify-center sm:col-span-3">
                <div className="inline-flex items-center rounded-full border border-winalia-violet/30 bg-winalia-violet/10 px-3 py-1 text-xs font-semibold text-winalia-violet">
                  {isCash ? player.earnings : player.reward}
                  <WCoinIcon size={18} className="ml-0.5" />
                </div>
              </div>

              <div className="col-span-6 sm:col-span-2">
                <div className="flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-white sm:justify-end">
                  {!isCash && <Star className="h-4 w-4 text-winalia-violet" />}
                  <span>{isCash ? player.matches : player.points}</span>
                </div>
              </div>

              {isCurrentUser && (
                <div className="absolute -right-2 -top-2 rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-2 py-0.5 text-[10px] font-bold text-white">
                  YOU
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
