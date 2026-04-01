/**
 * Centralized feature flags and default values.
 *
 * Consumed by data hooks, filter components, and pages so that
 * magic numbers and repeated string arrays live in one place.
 */

// ── API / mock defaults ──────────────────────────────────────────────

export const apiDefaults = {
  /** Simulated network delay in ms (used by simulateApi in dev) */
  mockDelay: 300,
  /** Simulated action delay in ms (optimistic action hooks) */
  actionDelay: 1000,
} as const;

// ── Filter defaults ──────────────────────────────────────────────────

/** The sentinel value meaning "show everything" in status/role filters */
export const FILTER_ALL = 'all' as const;

/** Default filter state shared by most list pages */
export const defaultFilterState: { searchQuery: string; statusFilter: string } = {
  searchQuery: '',
  statusFilter: FILTER_ALL,
};

/** Default filter state for the users page (uses different key names) */
export const defaultUserFilterState: { search: string; status: string } = {
  search: '',
  status: FILTER_ALL,
};

/** Default filter state for the staff page */
export const defaultStaffFilterState: { searchQuery: string; roleFilter: string } = {
  searchQuery: '',
  roleFilter: FILTER_ALL,
};

// ── Status filter options (value + label pairs for <select>) ─────────

export interface FilterOption {
  value: string;
  label: string;
}

export const transactionStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'processing', label: 'Processing' },
  { value: 'approved', label: 'Approved' },
  { value: 'completed', label: 'Completed' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'cancelled', label: 'Cancelled' },
];

export const userStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'banned', label: 'Banned' },
];

export const matchStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Status' },
  { value: 'waiting', label: 'Waiting' },
  { value: 'matched', label: 'Matched' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'disputed', label: 'Disputed' },
  { value: 'cancelled', label: 'Cancelled' },
];

export const kycStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

export const supportStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
];

export const disputeStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Status' },
  { value: 'open', label: 'Open' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
];

export const staffRoleOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Roles' },
  { value: 'management', label: 'Management' },
  { value: 'admin', label: 'Admin' },
  { value: 'moderator', label: 'Moderator' },
  { value: 'journalist', label: 'Journalist' },
];

// ── Blog ─────────────────────────────────────────────────────────────

export const defaultBlogFilterState: {
  searchQuery: string;
  statusFilter: string;
  categoryFilter: string;
  authorFilter: string;
  dateFrom: string;
  dateTo: string;
  sortBy: string;
} = {
  searchQuery: '',
  statusFilter: FILTER_ALL,
  categoryFilter: FILTER_ALL,
  authorFilter: FILTER_ALL,
  dateFrom: '',
  dateTo: '',
  sortBy: 'newest',
};

export const blogSortOptions: FilterOption[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'most_active', label: 'Most Active' },
  { value: 'my_articles', label: 'My Articles First' },
];

export const blogStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Status' },
  { value: 'draft', label: 'Draft' },
  { value: 'pending_review', label: 'Pending Review' },
  { value: 'revision_required', label: 'Revision Required' },
  { value: 'approved', label: 'Approved' },
  { value: 'published', label: 'Published' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'archived', label: 'Archived' },
];

export const blogCategoryOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Categories' },
  { value: 'news', label: 'News' },
  { value: 'guide', label: 'Guide' },
  { value: 'update', label: 'Platform Update' },
  { value: 'esports', label: 'Esports' },
  { value: 'community', label: 'Community' },
];

// ── Blog Review Queue ────────────────────────────────────────────────

export const defaultReviewFilterState: {
  searchQuery: string;
  statusFilter: string;
  categoryFilter: string;
  authorFilter: string;
  dateFrom: string;
  dateTo: string;
} = {
  searchQuery: '',
  statusFilter: FILTER_ALL,
  categoryFilter: FILTER_ALL,
  authorFilter: FILTER_ALL,
  dateFrom: '',
  dateTo: '',
};

export const reviewStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Review Status' },
  { value: 'pending_review', label: 'Pending Review' },
  { value: 'revision_required', label: 'Revision Required' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

// ── Shop ──────────────────────────────────────────────────────────────

export const defaultShopFilterState: {
  searchQuery: string;
  categoryFilter: string;
  statusFilter: string;
  rarityFilter: string;
  collectionFilter: string;
} = {
  searchQuery: '',
  categoryFilter: FILTER_ALL,
  statusFilter: FILTER_ALL,
  rarityFilter: FILTER_ALL,
  collectionFilter: FILTER_ALL,
};

export const shopCategoryOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Categories' },
  { value: 'avatar', label: 'Avatars' },
  { value: 'team_avatar', label: 'Team Avatars' },
  { value: 'name_color', label: 'Name Colors' },
  { value: 'name_effect', label: 'Name Effects' },
  { value: 'decoration', label: 'Decorations' },
  { value: 'boost', label: 'Boosts' },
  { value: 'sticker', label: 'Stickers' },
  { value: 'token', label: 'Tokens' },
];

export const shopStatusOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'hidden', label: 'Hidden' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'archived', label: 'Archived' },
];

export const shopRarityOptions: FilterOption[] = [
  { value: FILTER_ALL, label: 'All Rarities' },
  { value: 'Epic', label: 'Epic' },
  { value: 'Legendary', label: 'Legendary' },
  { value: 'Mythical', label: 'Mythical' },
];

// ── Shop Pricing / Currency Config ───────────────────────────────────

export interface ShopCurrencyConfig {
  code: 'W-Coins' | 'USD' | 'EUR';
  label: string;
  symbol: string;
  decimals: number;
  enabled: boolean;
}

export const shopCurrencies: ShopCurrencyConfig[] = [
  { code: 'W-Coins', label: 'W-Coins', symbol: '🪙', decimals: 0, enabled: true },
  { code: 'USD', label: 'US Dollar', symbol: '$', decimals: 2, enabled: true },
  { code: 'EUR', label: 'Euro', symbol: '€', decimals: 2, enabled: true },
];

export const defaultShopCurrency: ShopCurrencyConfig['code'] = 'W-Coins';

/** Mock conversion rates relative to W-Coins (1 W-Coin = X) */
export const shopConversionRates: Record<string, number> = {
  'W-Coins': 1,
  'USD': 0.01,
  'EUR': 0.009,
};

export const shopDiscountTypeOptions: FilterOption[] = [
  { value: 'percentage', label: 'Percentage (%)' },
  { value: 'absolute', label: 'Absolute (fixed)' },
];

export const shopPriceVisibilityOptions: FilterOption[] = [
  { value: 'visible', label: 'Visible to all' },
  { value: 'hidden', label: 'Hidden' },
  { value: 'login_only', label: 'Logged-in only' },
];

// ── Blog Quality Tools (Phase 2 — optional) ────────────────────────

export const blogQualityTools = {
  /** Plagiarism checker stub — mock score + highlighted sections */
  plagiarismChecker: true,
  /** Flesch-Kincaid readability score with gauge & suggestions */
  readabilityScore: true,
  /** Simple heuristic SEO score (keywords, meta length, headings) */
  seoScore: true,
  /** AI writing assistant modal with prompt → mock suggestions */
  aiWritingAssistant: true,
  /** Headline analyzer — power words, length, sentiment tips */
  headlineAnalyzer: true,
} as const;

export type BlogQualityToolKey = keyof typeof blogQualityTools;