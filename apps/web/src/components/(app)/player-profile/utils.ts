import type { Player } from '@/components/(app)/match-lobby/types';
import type { LeaderboardPlayer } from '@/data/mocks/leaderboardMocks';
import type { PlayerProfileData } from './PlayerProfileModal';

const COUNTRY_FLAG_TO_NAME: Record<string, string> = {
  '🇫🇷': 'France',
  '🇩🇪': 'Germany',
  '🇬🇧': 'United Kingdom',
  '🇪🇸': 'Spain',
  '🇮🇹': 'Italy',
  '🇵🇹': 'Portugal',
  '🇳🇱': 'Netherlands',
  '🇧🇪': 'Belgium',
};

const REGION_META: Record<string, { flag: string; label: string }> = {
  NA: { flag: '🇺🇸', label: 'North America' },
  EU: { flag: '🇪🇺', label: 'Europe' },
  ASIA: { flag: '🇯🇵', label: 'Asia' },
  OCE: { flag: '🇦🇺', label: 'Oceania' },
  SA: { flag: '🇧🇷', label: 'South America' },
  AFR: { flag: '🌍', label: 'Africa' },
};

const buildSocialLinks = (username: string) => {
  const handle = username.replace(/\s+/g, '').toLowerCase();
  return {
    twitter: `https://twitter.com/${handle}`,
    twitch: `https://twitch.tv/${handle}`,
    tiktok: `https://www.tiktok.com/@${handle}`,
    youtube: `https://www.youtube.com/@${handle}`,
  };
};

export const buildProfileDataFromMatchPlayer = (player: Player): PlayerProfileData => {
  const estimatedMatches = typeof player.rankPoints === 'number'
    ? Math.max(40, Math.round(player.rankPoints / 15))
    : undefined;
  const estimatedWins = typeof estimatedMatches === 'number'
    ? Math.round(estimatedMatches * 0.6)
    : undefined;
  const estimatedLosses = typeof estimatedMatches === 'number' && typeof estimatedWins === 'number'
    ? Math.max(0, estimatedMatches - estimatedWins)
    : undefined;

  const countryFlag = player.countryFlag;
  const country = countryFlag ? COUNTRY_FLAG_TO_NAME[countryFlag] ?? 'International' : 'International';

  return {
    username: player.username,
    avatar: player.avatar,
    rankTier: player.rankTier,
    elo: player.rankPoints,
    matches: estimatedMatches,
    wins: estimatedWins,
    losses: estimatedLosses,
    winRate:
      typeof estimatedWins === 'number' && typeof estimatedMatches === 'number'
        ? Math.round((estimatedWins / Math.max(1, estimatedMatches)) * 100)
        : undefined,
    countryFlag,
    country,
    socials: buildSocialLinks(player.username),
  };
};

export const buildProfileDataFromLeaderboard = (player: LeaderboardPlayer): PlayerProfileData => {
  const matches = player.matches ?? Math.max(80, Math.round((player.points ?? 2000) / 20));
  const wins = player.winRate
    ? Math.round((player.winRate / 100) * matches)
    : Math.round(matches * 0.6);
  const losses = Math.max(0, matches - wins);

  const regionInfo = player.region ? REGION_META[player.region] : undefined;

  return {
    username: player.username,
    avatar: player.avatar,
    rankTier: player.tier,
    elo: player.points,
    matches,
    wins,
    losses,
    winRate: player.winRate ?? Math.round((wins / Math.max(1, matches)) * 100),
    earnings: player.earnings ? Number(player.earnings.replace(/[^0-9.-]/g, '')) : undefined,
    countryFlag: regionInfo?.flag ?? '🌐',
    country: regionInfo?.label ?? 'Global',
    socials: buildSocialLinks(player.username),
  };
};
