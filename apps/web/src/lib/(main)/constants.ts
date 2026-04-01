// Main Site Routes
export const MAIN_ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  AFFILIATE: '/affiliate',
  BATTLE_PASS: '/battle-pass',
  BLOG: '/blog',
  WINAMATCH_INFO: '/winamatch-info',
  CONTACT: '/contact',
  HOW_TO_PLAY: '/how-to-play',
  LEADERBOARD: '/leaderboard',
  RANKED_INFO: '/ranked-info',
  REFERRAL: '/referral',
  RULES: '/rules',
  VIP: '/vip',
  SIGNUP: '/signup',
  LOGIN: '/login',
} as const;

// External Links
export const EXTERNAL_LINKS = {
  DISCORD: 'https://discord.gg/winalia',
  TWITTER: 'https://twitter.com/winalia',
  INSTAGRAM: 'https://instagram.com/winalia',
  YOUTUBE: 'https://youtube.com/winalia',
} as const;

// Platform Stats
export const PLATFORM_STATS = {
  PRIZES_DISTRIBUTED: '50,000+',
  MATCHES_PLAYED: '100,000+',
  MONTHLY_ACTIVE_USERS: '1,000+',
  ACTIVE_PLAYERS: '10,000+',
  TOTAL_PRIZES: '100K+',
} as const;

// Referral Constants
export const REFERRAL_REWARD = 0.5; // EUR per referral

// VIP Plan Prices
export const VIP_PRICES = {
  STANDARD: { EUR: 2.99, WCOINS: 3.49 },
  PLUS: { EUR: 5.99, WCOINS: 6.99 },
  PREMIUM: { EUR: 9.99, WCOINS: 11.99 },
} as const;

// Ranked Divisions
export const RANKED_DIVISIONS = [
  { name: 'Bronze', color: 'from-amber-700 to-amber-600', rankImage: 'Bronze' },
  { name: 'Silver', color: 'from-gray-400 to-gray-300', rankImage: 'Silver' },
  { name: 'Gold', color: 'from-amber-400 to-amber-300', rankImage: 'Gold' },
  { name: 'Platinum', color: 'from-cyan-500 to-cyan-400', rankImage: 'Platinium' },
  { name: 'Diamond', color: 'from-purple-600 to-purple-400', rankImage: 'Diamond' },
  { name: 'Elite', color: 'from-red-500 to-purple-600', rankImage: 'Grand Master' },
] as const;

// Ranked Season Info
export const RANKED_SEASON = {
  MONTHLY_PRIZE_POOL: '1,000',
  TOP_WINNERS: 50,
  SEASON_DURATION_DAYS: 30,
} as const;

// Game Modes
export const GAME_MODES = [
  'Realistic',
  'Zero Build Realistic',
  'Boxfight',
  'Zone Wars',
  'Piece Control',
  'Build Fight',
  'Kill Race',
  'Zero Build Kill Race',
] as const;

// Match Formats
export const MATCH_FORMATS = ['1v1', '2v2', '3v3', '4v4'] as const;

// Regions
export const REGIONS = [
  { value: 'EU', label: 'Europe' },
  { value: 'NAE', label: 'NA East' },
  { value: 'NAC', label: 'NA Central' },
  { value: 'NAW', label: 'NA West' },
  { value: 'SA', label: 'South America' },
  { value: 'ASIA', label: 'Asia' },
  { value: 'OCE', label: 'Oceania' },
  { value: 'ME', label: 'Middle East' },
] as const;

// Platforms
export const PLATFORMS = ['PC', 'Console', 'Mobile', 'Cross-platform'] as const;