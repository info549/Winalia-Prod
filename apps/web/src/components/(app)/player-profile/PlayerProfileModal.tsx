'use client';

import { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { X, Twitch, Youtube, Music2, Wallet, Twitter } from 'lucide-react';

export type PlayerProfileMode = 'cash' | 'ranked';

export interface PlayerProfileData {
  username: string;
  avatar?: string;
  winRate?: number;
  matches?: number;
  wins?: number;
  losses?: number;
  earnings?: number;
  elo?: number;
  rankTier?: string;
  winstreak?: string;
  wlr?: string;
  countryFlag?: string;
  country?: string;
  socials?: {
    twitter?: string;
    twitch?: string;
    youtube?: string;
    tiktok?: string;
    website?: string;
  };
  favouriteModes?: PlayerProfileMode[];
}

interface PlayerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  player: PlayerProfileData | null;
  activeMode: PlayerProfileMode;
  onModeChange: (mode: PlayerProfileMode) => void;
}

const SOCIAL_BUTTONS = [
  { key: 'twitter', icon: Twitter, label: 'X' },
  { key: 'twitch', icon: Twitch, label: 'Twitch' },
  { key: 'tiktok', icon: Music2, label: 'TikTok' },
  { key: 'youtube', icon: Youtube, label: 'YouTube' }
] as const;

const formatCurrency = (value?: number) => {
  if (typeof value !== 'number') return '—';
  return value.toLocaleString('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 1 });
};

const formatNumber = (value?: number) => {
  if (typeof value !== 'number') return '—';
  return value.toLocaleString();
};

type ProfileStat = {
  label: string;
  value?: string;
  valueNode?: ReactNode;
  className?: string;
};

const StatTile = ({ label, value, valueNode, className = '' }: ProfileStat) => (
  <div className={`flex flex-col rounded-2xl border border-gray-300 dark:border-white/10 bg-white dark:bg-white/5 px-4 py-3 text-center ${className}`}>
    <span className="text-[11px] font-medium uppercase tracking-wide text-gray-600 dark:text-white/60">{label}</span>
    <span className="mt-1 flex min-h-[32px] items-center justify-center text-lg font-semibold text-gray-900 dark:text-white">
      {valueNode ?? value ?? '—'}
    </span>
  </div>
);

const DIVISION_BADGE_MAP: Record<string, string> = {
  Master: '/Ranks/PremiumBadges/png/master.png',
  Diamond: '/Ranks/PremiumBadges/png/diamond.png',
  Platinum: '/Ranks/PremiumBadges/png/platinum.png',
  Gold: '/Ranks/PremiumBadges/png/gold.png',
  Silver: '/Ranks/PremiumBadges/png/silver.png',
  Bronze: '/Ranks/PremiumBadges/png/bronze.png',
  Elite: '/Ranks/PremiumBadges/png/master.png',
};

const getRankBadgeSrc = (tier?: string) => {
  if (!tier) return undefined;
  const base = tier.split(' ')[0];
  return DIVISION_BADGE_MAP[tier] ?? DIVISION_BADGE_MAP[base];
};

export default function PlayerProfileModal({ isOpen, onClose, player, activeMode, onModeChange }: PlayerProfileModalProps) {
  const winRate = Math.min(100, Math.max(0, player?.winRate ?? (() => {
    if (!player?.wins || !player?.matches) return 60;
    return Math.round((player.wins / Math.max(1, player.matches)) * 100);
  })()));

  const rankLabel = player?.rankTier ?? 'Unranked';
  const earningsLabel = formatCurrency(player?.earnings);
  const rankBadgeSrc = getRankBadgeSrc(player?.rankTier);
  const countryFlag = player?.countryFlag ?? '🌐';
  const countryLabel = player?.country ?? 'Global';
  const winRateAngle = winRate * 3.6;

  const cashStats: ProfileStat[] = [
    { label: 'Matches', value: formatNumber(player?.matches ?? 128) },
    { label: 'Earnings', value: earningsLabel },
    { label: 'Wins', value: formatNumber(player?.wins ?? Math.round((player?.matches ?? 120) * 0.6)) },
    { label: 'Losses', value: formatNumber(player?.losses ?? Math.round((player?.matches ?? 120) * 0.4)) },
  ];

  const rankedStats: ProfileStat[] = [
    { label: 'Matches', value: formatNumber(player?.matches ?? 96) },
    {
      label: 'Rank',
      valueNode: rankBadgeSrc ? (
        <Image
          src={rankBadgeSrc}
          alt={`${rankLabel} badge`}
          width={44}
          height={44}
          className="h-11 w-11 object-contain"
        />
      ) : (
        rankLabel
      )
    },
    { label: 'ELO', value: formatNumber(player?.elo ?? 1270) },
    { label: 'W / L', value: player?.wlr ?? `${player?.wins ?? 58} / ${player?.losses ?? 38}` },
  ];

  return (
    <AnimatePresence>
      {isOpen && player && (
        <>
          <motion.div
            key="profile-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[98] bg-black"
            onClick={onClose}
          />

          <motion.div
            key="profile-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 22 }}
            className="fixed inset-0 z-[99] flex items-center justify-center p-4"
          >
            <div className="relative w-[min(88vw,360px)] rounded-[26px] border border-gray-300 dark:border-white/10 bg-gradient-to-b from-white to-gray-100 dark:from-[#2b1248] dark:via-[#0b0514] dark:to-[#040207] p-[1px] shadow-[0_20px_55px_rgba(104,44,176,0.38)]">
              <div className="rounded-[24px] bg-gradient-to-b from-white to-gray-50 dark:from-[#120b1f] dark:via-[#0b0513] dark:to-[#050308] p-5 text-gray-900 dark:text-white">
                <button
                  onClick={onClose}
                  className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-gray-300 dark:border-white/15 bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-white/70 transition hover:bg-gray-200 dark:hover:bg-white/10"
                  aria-label="Close profile"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="relative">
                    <div className="absolute inset-0 blur-md bg-gradient-to-r from-winalia-violet/30 to-winalia-rose/40" aria-hidden />
                    <div className="relative h-28 w-28 overflow-hidden rounded-[26px] border border-gray-300 dark:border-white/15 bg-white dark:bg-black/30 shadow-[0_10px_35px_rgba(119,44,232,0.45)]">
                      {player.avatar ? (
                        <Image src={player.avatar} alt={player.username} fill className="object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gray-100 dark:bg-[#201436] text-3xl font-bold text-gray-400 dark:text-white/40">
                          {player.username.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                  </div>
                  {/* Username + Country flag row */}
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{player.username}</h2>
                    <span className="inline-flex items-center justify-center rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 px-2 py-1 text-base leading-none" aria-label={countryLabel}>
                      {countryFlag}
                    </span>
                  </div>

                  {/* Tip button row */}
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-winalia-violet/30 transition hover:opacity-90"
                    type="button"
                  >
                    <Wallet className="h-4 w-4" />
                    Tip
                  </button>

                  {/* Social bar */}
                  <div className="flex items-center justify-center gap-4 rounded-2xl border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-[#1a1424] px-5 py-2.5">
                    {SOCIAL_BUTTONS.map(({ key, icon: Icon, label }) => {
                      const url = player.socials?.[key as keyof typeof player.socials];
                      const base = "inline-flex items-center justify-center rounded-lg p-1.5 transition";
                      const active = "text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10";
                      const inactive = "text-gray-400 dark:text-white/30 cursor-default";
                      return url ? (
                        <a
                          key={key}
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className={`${base} ${active}`}
                          aria-label={`${player.username} on ${label}`}
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      ) : (
                        <span key={key} className={`${base} ${inactive}`} aria-label={`${label} unavailable`}>
                          <Icon className="h-5 w-5" />
                        </span>
                      );
                    })}
                  </div>

                  {/* Cash / Ranked toggle */}
                  <div className="mt-1 flex items-center gap-2 rounded-full border border-gray-300 dark:border-white/10 bg-gray-100 dark:bg-white/5 p-1">
                    {(['cash', 'ranked'] as PlayerProfileMode[]).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => onModeChange(mode)}
                        className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide transition ${
                          activeMode === mode
                            ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-lg shadow-winalia-violet/30'
                            : 'text-gray-700 dark:text-white/60'
                        }`}
                        type="button"
                      >
                        {mode === 'cash' ? 'WinaMatch' : 'Ranked'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-gray-200 dark:border-white/5 bg-white dark:bg-black/30 p-3.5">
                  <div className="grid grid-cols-2 gap-2">
                    {(activeMode === 'cash' ? cashStats : rankedStats).map((stat) => (
                      <StatTile key={stat.label} label={stat.label} value={stat.value} valueNode={stat.valueNode} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
