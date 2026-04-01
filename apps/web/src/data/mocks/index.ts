/**
 * Mocks Index
 * Central barrel export for all mock data
 */

// WinaMatch
export * from './winaMatchMocks';

// Header
export * from './headerMocks';

// Leaderboard
export {
  type LeaderboardPlayer,
  GAME_MODES,
  RANK_TIERS,
  REGIONS,
  TIME_PERIODS,
  SEASON_INFO,
  CURRENT_USER_RANK,
  MOCK_RANKED_PLAYERS,
  MOCK_CASH_PLAYERS,
} from './leaderboardMocks';

// Player profiles
export * from './playerMocks';

// Ranked
export * from './rankedMocks';

// Wallet
export * from './walletMocks';

// Watch/Streams - use explicit exports to avoid conflicts with leaderboardMocks
export {
  type TwitchStream,
  MOCK_STREAMS,
  formatStreamDuration,
  formatViews,
  formatTimeAgo,
} from './watchMocks';

// Main Site (Marketing) - explicit exports to avoid conflicts
export {
  ABOUT_REWARD_ENTRIES,
  ABOUT_STATS,
  ABOUT_VALUES,
  AFFILIATE_STEPS,
  AFFILIATE_TESTIMONIALS,
  AFFILIATE_FAQS,
  AFFILIATE_TIERS,
  AFFILIATE_METRICS,
  AFFILIATE_PARTNER_PERKS,
  AFFILIATE_PARTNER_TYPES,
  HOW_TO_PLAY_STEPS,
  HOW_TO_PLAY_TIMELINE,
  HOW_TO_PLAY_MODES,
  HOW_TO_PLAY_RESOURCES,
  LEADERBOARD_STATS,
  LEADERBOARD_QUICK_LINKS,
  CASH_MATCHES_LEADERBOARD,
  RANKED_LEADERBOARD,
  RANKED_REWARDS,
  LEADERBOARD_CASH_FAQS,
  LEADERBOARD_RANKED_FAQS,
  CONTACT_OPTIONS,
  CONTACT_RESOURCES,
  REFERRAL_STEPS,
  REFERRAL_TESTIMONIALS,
  REFERRAL_FAQS,
  CASH_MATCHES_STATS,
  CASH_MATCHES_FEATURES,
  LIVE_WINA_MATCHES,
  RECENT_WINA_MATCHES,
  WINA_MATCHES_FAQS,
  BATTLE_PASS_REWARD_TIERS,
  BATTLE_PASS_HOW_IT_WORKS,
  VIP_COMPARISON_FEATURES,
  VIP_FAQS,
  VIP_SOCIAL_STATS,
  GENERAL_RULES,
  MAP_RULES,
  PENALTIES,
  RANKED_INFO_FAQS,
  RANKED_INFO_BOXES,
  PLAYER_AVATARS,
  VIP_AVATARS,
} from './mainMocks';