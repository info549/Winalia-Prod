export const HERO_METRICS = [
  { label: 'Active Ranked Players', value: '5,240', iconName: 'Users' as const, gradient: 'from-purple-500 to-purple-600' },
  { label: 'Matches Today', value: '1,982', iconName: 'Target' as const, gradient: 'from-emerald-500 to-emerald-600' },
  { label: 'Avg. Queue Time', value: '45s', iconName: 'Zap' as const, gradient: 'from-blue-500 to-cyan-500' },
  { label: 'Prize Pool', value: '3,000', iconName: 'Trophy' as const, gradient: 'from-amber-500 to-amber-600' },
];

export const HERO_QUEUE = {
  mode: '1v1 Ranked • Realistic',
  mapCode: '0000-0000-0000',
  region: 'Europe',
  platform: 'Cross-platform',
  rank: 'Gold II',
  elo: 1270,
  streak: '3W',
  prizePool: '1,000',
};

export const TOP10_PRIZES = ['1,250', '900', '700', '500', '350', '250', '200', '150', '120', '100'];

export const RANKED_PLAYERS = [
  { rank: 1, username: 'Tundra', points: 2850, wins: 142, losses: 23, winRate: 86, trend: 'up' as const, change: 3, avatar: '/Avatars/Legendary/Brady.png', division: 'Elite' },
  { rank: 2, username: 'Jack', points: 2740, wins: 138, losses: 28, winRate: 83, trend: 'up' as const, change: 1, avatar: '/Avatars/Legendary/Jake Paul.png', division: 'Elite' },
  { rank: 3, username: 'Riven', points: 2635, wins: 129, losses: 31, winRate: 81, trend: 'down' as const, change: 2, avatar: '/Avatars/Legendary/Kendrick Lamar.png', division: 'Elite' },
  { rank: 4, username: 'Nova', points: 2530, wins: 121, losses: 35, winRate: 78, trend: 'same' as const, change: 0, avatar: '/Avatars/Legendary/Dicaprio.png', division: 'Diamond' },
  { rank: 5, username: 'Echo', points: 2425, wins: 118, losses: 38, winRate: 76, trend: 'up' as const, change: 2, avatar: '/Avatars/Legendary/Stark.png', division: 'Diamond' },
  { rank: 6, username: 'Frost', points: 2310, wins: 112, losses: 42, winRate: 73, trend: 'down' as const, change: 1, avatar: '/Avatars/Legendary/Drake.png', division: 'Diamond' },
  { rank: 7, username: 'Blaze', points: 2200, wins: 105, losses: 45, winRate: 70, trend: 'up' as const, change: 4, avatar: '/Avatars/Legendary/Messi.png', division: 'Platinum' },
  { rank: 8, username: 'Storm', points: 2090, wins: 98, losses: 48, winRate: 67, trend: 'same' as const, change: 0, avatar: '/Avatars/Legendary/Eminem.png', division: 'Platinum' },
  { rank: 9, username: 'Shadow', points: 1980, wins: 92, losses: 52, winRate: 64, trend: 'up' as const, change: 1, avatar: '/Avatars/Legendary/McGregor.png', division: 'Platinum' },
  { rank: 10, username: 'Viper', points: 1870, wins: 85, losses: 55, winRate: 61, trend: 'down' as const, change: 3, avatar: '/Avatars/Legendary/Neymar.png', division: 'Gold' },
  { rank: 11, username: 'Phoenix', points: 1760, wins: 80, losses: 58, winRate: 58, trend: 'up' as const, change: 2, avatar: '/Avatars/Legendary/LebronJames.png', division: 'Gold' },
  { rank: 12, username: 'Wolf', points: 1650, wins: 75, losses: 60, winRate: 56, trend: 'same' as const, change: 0, avatar: '/Avatars/Legendary/Holland.png', division: 'Gold' },
  { rank: 13, username: 'Dragon', points: 1540, wins: 70, losses: 62, winRate: 53, trend: 'down' as const, change: 1, avatar: '/Avatars/Legendary/Statham.png', division: 'Silver' },
  { rank: 14, username: 'Tiger', points: 1430, wins: 65, losses: 65, winRate: 50, trend: 'up' as const, change: 3, avatar: '/Avatars/Legendary/Shakira.png', division: 'Silver' },
  { rank: 15, username: 'Eagle', points: 1320, wins: 60, losses: 68, winRate: 47, trend: 'down' as const, change: 2, avatar: '/Avatars/Legendary/Einstein.png', division: 'Silver' },
];

export const RANKED_RECENT_MATCHES = [
  { id: 1, type: 'Ranked • Realistic 1v1', opponent: 'Nova', result: 'win' as const, reward: 24, date: '1 hr ago' },
  { id: 2, type: 'Ranked • Realistic 1v1', opponent: 'Riven', result: 'loss' as const, reward: -11, date: '9 hrs ago' },
  { id: 3, type: 'Ranked • Realistic 1v1', opponent: 'Jack', result: 'win' as const, reward: 18, date: '1 day ago' },
  { id: 4, type: 'Ranked • Realistic 1v1', opponent: 'Echo', result: 'win' as const, reward: 15, date: '2 days ago' },
];

export const YOUR_STATS = {
  rank: 247,
  division: 'Gold I',
  nextDivision: 'Platinum V',
  points: 1_452,
  nextDivisionPoints: 1_650,
  winRate: 64,
  matches: 312,
  wins: 198,
  streak: 6,
  topModes: [
    { label: 'Zone Wars', winRate: 72 },
    { label: 'Realistic', winRate: 66 },
    { label: 'Box Fight', winRate: 58 },
  ],
};

export const DIVISION_BADGE_MAP: Record<string, string> = {
  Elite: '/Ranks/PremiumBadges/png/master.png',
  Diamond: '/Ranks/PremiumBadges/png/diamond.png',
  Platinum: '/Ranks/PremiumBadges/png/platinum.png',
  Gold: '/Ranks/PremiumBadges/png/gold.png',
  Silver: '/Ranks/PremiumBadges/png/silver.png',
  Bronze: '/Ranks/PremiumBadges/png/bronze.png',
};

export const getDivisionBadgeSrc = (division: string) => {
  const baseDivision = division.split(' ')[0];
  return DIVISION_BADGE_MAP[division] ?? DIVISION_BADGE_MAP[baseDivision];
};

export type RankedPlayer = typeof RANKED_PLAYERS[number];
export type HeroMetric = typeof HERO_METRICS[number];
export type HeroQueue = typeof HERO_QUEUE;
export type RecentMatch = typeof RANKED_RECENT_MATCHES[number];
export type YourStats = typeof YOUR_STATS;