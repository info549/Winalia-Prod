import type { LucideIcon } from 'lucide-react';

// Generic Step/Feature Types
export interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
}

export interface Stat {
  label: string;
  value: string;
  icon?: LucideIcon;
  gradient?: string;
}

// Testimonial Types
export interface Testimonial {
  name: string;
  author?: string;
  quote: string;
  avatar?: string;
  role?: string;
  rating?: number;
}

// FAQ Types
export interface FAQItem {
  question: string;
  answer: string;
}

// Card/Link Types
export interface InfoCard {
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
  color?: string;
}

export interface QuickLink {
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
}

// Affiliate Types
export interface AffiliateTier {
  label: string;
  slug: string;
  commissionRate: number;
}

export interface AffiliateMetric {
  label: string;
  value: string;
}

// WinaMatch Types
export interface WinaMatch {
  status: 'Live' | 'Created' | 'Finished';
  title: string;
  region: string;
  firstTo: string;
  platform: string;
  access: number;
  winnings: number;
  timeLeft?: string;
}

export interface RecentMatch {
  status: 'Live' | 'Created' | 'Finished';
  player: string;
  gameMode: string;
  access: number;
  winnings: number;
  highlight?: boolean;
}

// Leaderboard Types
export interface LeaderboardEntry {
  rank: number;
  player: string;
  avatar: string;
  earnings: string;
  matches: number;
}

export interface RankedPlayer {
  rank: number;
  username: string;
  points: number;
  reward: string;
  avatar: string;
}

// Reward Types
export interface SeasonReward {
  rank: string;
  reward: string;
}

export interface BattlePassReward {
  id: number;
  coins: number;
  claimed?: boolean;
  locked?: boolean;
  level: number;
  name?: string;
  iconUrl?: string;
}

export interface RewardTier {
  tier: 'FREE' | 'PREMIUM';
  rewards: BattlePassReward[];
}

// VIP Types
export interface VIPPlan {
  key: string;
  label: string;
  price: string;
  subline: string;
  indicator: string;
  highlight?: boolean;
  badge?: string;
}

export interface ComparisonFeature {
  name: string;
  free: boolean | number | string;
  standard: boolean | number | string;
  plus: boolean | number | string;
  premium: boolean | number | string;
  [key: string]: boolean | number | string;
}

// Rules Types
export interface RuleCategory {
  icon: LucideIcon;
  title: string;
  description: string;
  rules: string[];
  footer?: string;
}

export interface MapRule {
  name: string;
  icon: LucideIcon;
  color: 'violet' | 'rose';
  mapCode?: string;
  mapCodes?: string[];
  rules: string[];
}

export interface Penalty {
  icon: LucideIcon;
  severity: string;
  color: 'yellow' | 'orange' | 'red';
  description: string;
}

// Contact Types
export interface ContactOption {
  icon: LucideIcon;
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  arrow?: boolean;
}

export interface Resource {
  icon: LucideIcon;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
}

// About Types
export interface RewardEntry {
  avatar: string;
  amount: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}