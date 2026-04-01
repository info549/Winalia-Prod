'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Star, CalendarDays, Swords, Trophy } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import HeroSection from './HeroSection';
import StatsSection from './StatsSection';
import LeaderboardSection from './LeaderboardSection';
import RankedActivitySection from './RankedActivitySection';
import type { RankedPlayer, HeroMetric, HeroQueue, RecentMatch, YourStats } from '@/data/mocks/rankedMocks';

const DIVISION_BADGE_MAP: Record<string, string> = {
  Elite: '/Ranks/PremiumBadges/png/master.png',
  Diamond: '/Ranks/PremiumBadges/png/diamond.png',
  Platinum: '/Ranks/PremiumBadges/png/platinum.png',
  Gold: '/Ranks/PremiumBadges/png/gold.png',
  Silver: '/Ranks/PremiumBadges/png/silver.png',
  Bronze: '/Ranks/PremiumBadges/png/bronze.png',
};

function getDivisionBadgeSrc(division: string): string | undefined {
  const baseDivision = division.split(' ')[0];
  return DIVISION_BADGE_MAP[division] ?? DIVISION_BADGE_MAP[baseDivision];
}

type RankedClientProps = {
  initialPlayers: RankedPlayer[];
  initialHeroMetrics: HeroMetric[];
  initialHeroQueue: HeroQueue;
  initialRecentMatches: RecentMatch[];
  initialYourStats: YourStats;
  prizes: string[];
};

export default function RankedClient({
  initialPlayers,
  initialHeroMetrics,
  initialHeroQueue,
  initialRecentMatches,
  initialYourStats,
  prizes,
}: RankedClientProps) {
  const router = useRouter();
  const variants = useAccessibleVariants();
  const [searchQuery, setSearchQuery] = useState('');

  // TODO: Supabase state scaffolding
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  // TODO: Replace with Supabase results
  const [players, setPlayers] = useState(initialPlayers);
  const [heroMetrics, setHeroMetrics] = useState(initialHeroMetrics);
  const [heroQueue, setHeroQueue] = useState(initialHeroQueue);
  const [recentMatches, setRecentMatches] = useState(initialRecentMatches);
  const [yourStats, setYourStats] = useState(initialYourStats);

  // TODO: Supabase data fetch & realtime subscriptions
  useEffect(() => {
    // Placeholder for Supabase integration
  }, []);

  const handleFindMatch = async () => {
    if (isMutating || isLoading) return;
    
    setIsMutating(true);
    setError(null);
    
    try {
      // TODO: Supabase mutation to find/create ranked match
      const matchId = `ranked-${Date.now()}`;
      router.push(`/ranked/${matchId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start match');
    } finally {
      setIsMutating(false);
    }
  };

  const filteredPlayers = players
    .filter((player) => player.username.toLowerCase().includes(searchQuery.toLowerCase()))
    .slice(0, 10);

  const progressToNextDivision = Math.min(
    100,
    Math.round((yourStats.points / yourStats.nextDivisionPoints) * 100)
  );

  const statsCards = [
    {
      label: 'Win rate',
      value: `${yourStats.winRate}%`,
      icon: Star,
      iconGradient: 'from-emerald-400 to-emerald-500',
      badge: 'Consistency',
      badgeClasses: 'text-emerald-700 bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-500/15',
      progress: yourStats.winRate,
      progressGradient: 'from-emerald-400 to-emerald-200',
    },
    {
      label: 'Matches played',
      value: yourStats.matches.toLocaleString(),
      icon: CalendarDays,
      iconGradient: 'from-blue-500 to-cyan-400',
      badge: 'Volume',
      badgeClasses: 'text-cyan-700 bg-cyan-100 dark:text-cyan-200 dark:bg-cyan-500/15',
      progress: Math.min((yourStats.matches / 400) * 100, 100),
      progressGradient: 'from-cyan-400 to-blue-400',
    },
    {
      label: 'Wins',
      value: yourStats.wins.toLocaleString(),
      icon: Swords,
      iconGradient: 'from-amber-500 to-rose-500',
      badge: `${yourStats.streak} streak`,
      badgeClasses: 'text-amber-700 bg-amber-100 dark:text-amber-200 dark:bg-amber-500/15',
      progress: Math.min((yourStats.wins / yourStats.matches) * 100, 100),
      progressGradient: 'from-amber-400 via-rose-400 to-rose-500',
    },
    {
      label: 'Elo',
      value: yourStats.points.toLocaleString(),
      icon: Trophy,
      iconGradient: 'from-purple-500 to-winalia-rose',
      badge: yourStats.nextDivision,
      badgeClasses: 'text-purple-700 bg-purple-100 dark:text-purple-200 dark:bg-purple-500/15',
      progress: progressToNextDivision,
      progressGradient: 'from-purple-400 to-pink-400',
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-winalia-violet border-r-transparent" />
          <p className="text-sm text-slate-500 dark:text-white/60">Loading ranked data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16 text-slate-900 sm:space-y-8 dark:text-white">
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-rose-800 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-200"
        >
          <p className="text-sm font-medium">{error}</p>
        </motion.div>
      )}

      <HeroSection
        heroQueue={heroQueue}
        progressToNextDivision={progressToNextDivision}
        nextDivision={yourStats.nextDivision}
        onFindMatch={handleFindMatch}
        isMutating={isMutating}
        isLoading={isLoading}
        getDivisionBadgeSrc={getDivisionBadgeSrc}
      />

      <StatsSection statsCards={statsCards} />

      <LeaderboardSection
        heroMetrics={heroMetrics}
        filteredPlayers={filteredPlayers}
        yourStats={yourStats}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        prizes={prizes}
        getDivisionBadgeSrc={getDivisionBadgeSrc}
      />

      <RankedActivitySection recentMatches={recentMatches} />
    </div>
  );
}