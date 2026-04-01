import { ReactNode } from "react";

// User Types
// TODO: Import UserStatus from @winalia/shared-types/user
export type UserStatus = 'active' | 'suspended' | 'banned';
// TODO: Import KYCStatus from @winalia/shared-types/user
export type KYCStatus = 'not_submitted' | 'pending' | 'approved' | 'rejected';
// TODO: Import PremiumTier from @winalia/shared-types/enums
export type PremiumTier = 'none' | 'plus' | 'premium';
// TODO: Import Platform from @winalia/shared-types/enums
export type Platform = 'PC' | 'PlayStation' | 'Xbox' | 'Nintendo Switch';
// TODO: Import BanDuration from @winalia/shared-types/user
export type BanDuration = '24h' | '3d' | '1w' | 'lifetime';

export interface BanInfo {
  isBanned: boolean;
  duration?: BanDuration;
  reason?: string;
  bannedAt?: string;
  bannedBy?: string;
  expiresAt?: string;
}

// TODO: Extend BaseUser from @winalia/shared-types/user — shared fields: id, username, email, createdAt
export interface User {
  id: string;
  username: string;
  displayName: string;
  epicId: string;
  email: string;
  avatarUrl?: string;
  status: UserStatus;
  kycStatus: KYCStatus;
  premiumTier: PremiumTier;
  balance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  totalMatches: number;
  winRate: number;
  createdAt: string;
  lastLoginAt?: string;
  country?: string;
  region?: string;
  platform?: Platform;
  ipAddress?: string;
  elo?: number;
  banInfo?: BanInfo;
}

// User History Types
export interface UserDeposit {
  id: string;
  amount: number;
  wCoins: number;
  paymentMethod: string;
  status: TransactionStatus;
  createdAt: string;
}

export interface UserPurchase {
  id: string;
  itemName: string;
  itemType: 'shop' | 'premium' | 'other';
  amount: number;
  createdAt: string;
}

export interface UserTip {
  id: string;
  toUserId: string;
  toUsername: string;
  amount: number;
  fee: number;
  createdAt: string;
}

export interface UserMatchHistory {
  id: string;
  opponentUsername: string;
  mode: string;
  wager: number;
  result: 'win' | 'loss' | 'cancelled' | 'disputed';
  profit?: number;
  createdAt: string;
}

export interface UserHistory {
  deposits: UserDeposit[];
  purchases: UserPurchase[];
  tips: UserTip[];
  matches: UserMatchHistory[];
}

// Wallet Types
// TODO: Move WalletTransaction to @winalia/shared-types/wallet
export interface WalletTransaction {
  id: string;
  type: 'add' | 'remove';
  amount: number;
  note: string;
  adminId: string;
  adminName: string;
  createdAt: string;
}

// TODO: Move UserWallet to @winalia/shared-types/wallet
export interface UserWallet {
  userId: string;
  username: string;
  displayName: string;
  balance: number;
  totalAdded: number;
  totalRemoved: number;
  transactions: WalletTransaction[];
}

export interface WalletStats {
  totalInCirculation: number;
  totalUsers: number;
  totalAdded: number;
  totalRemoved: number;
  // Enhanced stats
  circulationTrend: number;
  circulationSparkline: number[];
  usersTrend: number;
  avgBalance: number;
  avgBalanceTrend: number;
  avgBalanceSparkline: number[];
  addedTrend: number;
  addedSparkline: number[];
  removedTrend: number;
  removedSparkline: number[];
  netChange: number;
  netChangeTrend: number;
  topBalanceUser: string;
  topBalance: number;
  transactionVolume: number;
  transactionTrend: number;
}

// Profits Types
export interface MatchProfit {
  matchId: string;
  player1: string;
  player2: string;
  wager: number;
  commission: number; // 5%
  createdAt: string;
}

export interface ShopProfit {
  purchaseId: string;
  userId: string;
  username: string;
  itemName: string;
  amount: number; // 100% profit
  createdAt: string;
}

export interface PremiumProfit {
  subscriptionId: string;
  userId: string;
  username: string;
  tier: PremiumTier;
  amount: number; // 100% profit
  createdAt: string;
}

export interface TipProfit {
  tipId: string;
  fromUserId: string;
  fromUsername: string;
  toUserId: string;
  toUsername: string;
  tipAmount: number;
  feePercent: number; // 10% non-premium, 5% plus, 0% premium
  feeAmount: number;
  createdAt: string;
}

export interface TransactionProfit {
  transactionId: string;
  type: 'withdrawal';
  userId: string;
  username: string;
  amount: number;
  method: PaymentMethod;
  feeFlat: number; // 1 W-Coin
  feePercent: number; // 2.5% bank, 1% crypto, 5% paypal
  totalFee: number;
  createdAt: string;
}

export interface ProfitsSummary {
  matchProfits: number;
  shopProfits: number;
  premiumProfits: number;
  tipProfits: number;
  transactionProfits: number;
  totalProfits: number;
}

// Transaction Types
// TODO: Import TransactionStatus from @winalia/shared-types/transaction — admin is superset (6 values vs web's 4)
export type TransactionStatus = 'pending' | 'processing' | 'approved' | 'completed' | 'rejected' | 'cancelled';
// TODO: Import PaymentMethod from @winalia/shared-types/transaction — normalize 'bank' vs 'bank_transfer', add 'crypto'
export type PaymentMethod = 'bank_transfer' | 'paypal' | 'crypto' | 'card';

// TODO: Extend BaseTransaction from @winalia/shared-types/transaction — shared fields: id, amount, status, method, createdAt
export interface ManualDeposit {
  displayName: ReactNode;
  id: string;
  userId: string;
  username: string;
  amount: number;
  paymentMethod: string;
  transactionRef: string;
  proofUrl?: string;
  status: TransactionStatus;
  adminNote?: string;
  createdAt: string;
  processedAt?: string;
  processedBy?: string;
}

// TODO: Extend BaseTransaction from @winalia/shared-types/transaction
export interface Withdrawal {
  displayName: ReactNode;
  id: string;
  userId: string;
  username: string;
  amount: number;
  paymentMethod: string;
  paymentDetails: string;
  destinationAddress: string;
  status: TransactionStatus;
  adminNote?: string;
  createdAt: string;
  processedAt?: string;
  processedBy?: string;
}

// KYC Types
// TODO: Import DocumentType from @winalia/shared-types/kyc
export type DocumentType = 'passport' | 'national_id' | 'drivers_license';

// TODO: Move KYCSubmission to @winalia/shared-types/kyc
export interface KYCSubmission {
  id: string;
  userId: string;
  username: string;
  email: string;
  fullName: string;
  dateOfBirth: string;
  country: string;
  documentType: DocumentType;
  documentNumber: string;
  documentFrontUrl: string;
  documentBackUrl?: string;
  selfieUrl: string;
  verificationLevel: 1 | 2 | 3;
  levelLabel?: string;
  addressProofUrl?: string;
  status: KYCStatus;
  rejectionReason?: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

// Match Types
// TODO: Import MatchStatus from @winalia/shared-types/match — unify with web enum (use string union)
export type MatchStatus = 'waiting' | 'matched' | 'in_progress' | 'completed' | 'disputed' | 'cancelled';
// TODO: Import MatchType from @winalia/shared-types/match
export type MatchType = 'cash' | 'ranked' | 'tournament';
// TODO: Import MatchMode from @winalia/shared-types/match
export type MatchMode = 'box_fight' | 'zone_wars' | 'realistic' | 'build';

// TODO: Extend BaseMatch from @winalia/shared-types/match — shared fields: id, status, gameMode, createdAt
export interface Match {
  id: string;
  type: MatchType;
  mode: MatchMode | string;
  player1Id: string;
  player1Username: string;
  player1Elo?: number;
  player2Id?: string;
  player2Username?: string;
  player2Elo?: number;
  wagerAmount: number;
  isPrivate: boolean;
  status: MatchStatus;
  winnerId?: string;
  eloGained?: number;
  evidenceUrls?: string[];
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
}

// Dispute Types
// TODO: Import DisputeStatus from @winalia/shared-types/dispute
export type DisputeStatus = 'open' | 'under_review' | 'resolved' | 'closed';

export interface DisputeEvidence {
  type: 'screenshot' | 'video' | 'text';
  url: string;
  uploadedAt: string;
}

// TODO: Move Dispute to @winalia/shared-types/dispute
export interface Dispute {
  id: string;
  matchId: string;
  match: Match;
  reporterId: string;
  reporterUsername: string;
  reportedId: string;
  reportedUsername: string;
  reason: string;
  evidence: DisputeEvidence[];
  status: DisputeStatus;
  resolution?: string;
  resolvedBy?: string;
  createdAt: string;
  resolvedAt?: string;
}

// Support Types
// TODO: Import TicketStatus from @winalia/shared-types/support
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
// TODO: Import TicketPriority from @winalia/shared-types/support
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
// TODO: Import TicketCategory from @winalia/shared-types/support
export type TicketCategory = 'account' | 'payment' | 'match' | 'technical' | 'other';

export interface TicketMessage {
  id: string;
  senderId: string;
  senderName: string;
  isAdmin: boolean;
  content: string;
  createdAt: string;
}

// TODO: Move SupportTicket to @winalia/shared-types/support
export interface SupportTicket {
  id: string;
  userId: string;
  username: string;
  email: string;
  subject: string;
  category: TicketCategory;
  message: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo?: string;
  messages: TicketMessage[];
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

// Admin User & Staff Types
// TODO: Import StaffRole from @winalia/shared-types/staff
export type StaffRole = 'management' | 'admin' | 'moderator' | 'journalist';

// TODO: Move StaffMember to @winalia/shared-types/staff
export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  avatarUrl?: string;
  createdAt: string;
  lastLoginAt?: string;
  createdBy?: string;
}

// TODO: Move AdminUser to @winalia/shared-types/staff
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  avatarUrl?: string;
  lastLoginAt?: string;
}

// Shop Types
// TODO: Import ShopItemType from @winalia/shared-types/shop
export type ShopItemType =
  | 'avatar'
  | 'team_avatar'
  | 'name_color'
  | 'name_effect'
  | 'decoration'
  | 'boost'
  | 'sticker'
  | 'token'
  | 'battle_pass';

// TODO: Import ShopRarity from @winalia/shared-types/shop
export type ShopRarity = 'Epic' | 'Legendary' | 'Mythical';

// TODO: Import ShopCurrency from @winalia/shared-types/shop
export type ShopCurrency = 'W-Coins' | 'USD' | 'EUR';

export interface ShopPrice {
  currency: ShopCurrency;
  amount: number;
}

export type ShopDiscountType = 'percentage' | 'absolute';

export interface ShopDiscount {
  id: string;
  type: ShopDiscountType;
  value: number;
  label: string;
  startAt: string;
  endAt: string;
  isActive: boolean;
}

export type ShopPriceVisibility = 'visible' | 'hidden' | 'login_only';

export interface ShopPriceHistory {
  id: string;
  productId: string;
  currency: ShopCurrency;
  oldAmount: number;
  newAmount: number;
  changedBy: string;
  changedAt: string;
  discountApplied?: string;
}

export interface ShopPricingStats {
  productsWithDiscount: number;
  activePromos: number;
  freePromoCount: number;
  avgPriceWCoins: number;
}

// TODO: Import ShopStatus from @winalia/shared-types/shop
export type ShopStatus = 'active' | 'hidden' | 'upcoming' | 'archived';

// TODO: Import ShopInventoryType from @winalia/shared-types/shop
export type ShopInventoryType = 'unlimited' | 'limited';

export interface ShopAsset {
  id: string;
  productId: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  uploadedAt: string;
}

export interface ShopPreviewConfig {
  /** Background gradient or color for the preview card */
  bgGradient?: string;
  /** Whether to show a 3D-style tilt effect */
  tiltEffect?: boolean;
  /** Custom badge text (e.g. "NEW", "HOT") */
  badgeText?: string;
  badgeColor?: string;
}

// TODO: Move ShopProduct to @winalia/shared-types/shop
export interface ShopProduct {
  id: string;
  title: string;
  description: string;
  type: ShopItemType;
  status: ShopStatus;
  rarity?: ShopRarity;
  priceCoins: number;
  priceCash?: number;
  currency: ShopCurrency;
  prices: ShopPrice[];
  discount?: ShopDiscount;
  isFreePromo: boolean;
  freePromoReason?: string;
  requiresOwnership?: string;
  priceVisibility: ShopPriceVisibility;
  inventoryType: ShopInventoryType;
  stockTotal?: number;
  stockRemaining?: number;
  salesCount: number;
  imageUrl?: string;
  colorHex?: string;
  effectType?: string;
  effectColor?: string;
  decorationVariant?: string;
  assets: ShopAsset[];
  previewConfig?: ShopPreviewConfig;
  autoDisableOnSellout?: boolean;
  ownershipCount: number;
  collection?: string;
  tags?: string[];
  isActive: boolean;
  rotationStart?: string;
  rotationEnd?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

export interface ShopStats {
  totalProducts: number;
  activeProducts: number;
  hiddenProducts: number;
  upcomingProducts: number;
  lowStockProducts: number;
  totalRevenue: number;
}

// ── Shop Ownership ────────────────────────────────────────────────────
// TODO: Move to @winalia/shared-types when ready

export interface ShopOwnership {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  username: string;
  purchaseId: string;
  purchasedAt: string;
  gifted: boolean;
  expiresAt?: string;
}

export interface ShopInventoryStats {
  limitedItemsLive: number;
  lowStockCount: number;
  soldOutCount: number;
  totalOwnerships: number;
}

// ── Shop Taxonomy ─────────────────────────────────────────────────────
// TODO: Move to @winalia/shared-types when ready

export interface ShopCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  sortOrder: number;
  productCount: number;
  status: 'active' | 'hidden';
  createdAt: string;
  updatedAt: string;
}

export interface ShopCollection {
  id: string;
  name: string;
  slug: string;
  description?: string;
  coverImage?: string;
  timeframe?: { start: string; end: string };
  sortOrder: number;
  productCount: number;
  featured: boolean;
  status: 'active' | 'hidden' | 'upcoming' | 'archived';
  createdAt: string;
  updatedAt: string;
}

// ── Blog Types ───────────────────────────────────────────────────────

export type BlogArticleStatus =
  | 'draft'
  | 'pending_review'
  | 'revision_required'
  | 'approved'
  | 'published'
  | 'rejected'
  | 'archived';

/** Human-readable labels for each status. */
export const ARTICLE_STATUS_LABELS: Record<BlogArticleStatus, string> = {
  draft: 'Draft',
  pending_review: 'Pending Review',
  revision_required: 'Revision Required',
  approved: 'Approved',
  published: 'Published',
  rejected: 'Rejected',
  archived: 'Archived',
};

/** Valid transitions from each status. */
export const ARTICLE_STATUS_TRANSITIONS: Record<BlogArticleStatus, BlogArticleStatus[]> = {
  draft:              ['pending_review'],
  pending_review:     ['revision_required', 'approved', 'rejected'],
  revision_required:  ['pending_review'],
  approved:           ['published'],
  published:          ['draft', 'archived'],
  rejected:           ['draft'],
  archived:           ['draft'],
};

/** Statuses that lock the editor for the journalist (read-only). */
export const LOCKED_STATUSES: BlogArticleStatus[] = ['pending_review', 'approved', 'published', 'rejected'];

export interface ArticleStatusHistory {
  id: string;
  articleId: string;
  fromStatus: BlogArticleStatus | null;
  toStatus: BlogArticleStatus;
  userId: string;
  userName: string;
  note?: string;
  timestamp: string;
}

export type BlogAction =
  | 'blog:create'
  | 'blog:edit_own'
  | 'blog:edit_any'
  | 'blog:delete_own'
  | 'blog:delete_any'
  | 'blog:publish'
  | 'blog:review'
  | 'blog:unlock'
  | 'blog:view_dashboard'
  | 'blog:view_all';

/**
 * Which roles are allowed each blog action.
 * Checked by `hasActionPermission` in AuthContext and `canManageArticle` helper.
 */
export const blogPermissions: Record<BlogAction, StaffRole[]> = {
  'blog:create':         ['journalist', 'admin', 'management'],
  'blog:edit_own':       ['journalist', 'admin', 'management'],
  'blog:edit_any':       ['admin', 'management'],
  'blog:delete_own':     ['journalist', 'admin', 'management'],
  'blog:delete_any':     ['admin', 'management'],
  'blog:publish':        ['admin', 'management'],
  'blog:review':         ['admin', 'management'],
  'blog:unlock':         ['admin', 'management'],
  'blog:view_dashboard': ['journalist', 'admin', 'management'],
  'blog:view_all':       ['admin', 'management'],
};

export type BlogCategory = 'news' | 'guide' | 'update' | 'esports' | 'community';

export const BLOG_CATEGORIES: { value: BlogCategory; label: string }[] = [
  { value: 'news', label: 'News' },
  { value: 'guide', label: 'Guide' },
  { value: 'update', label: 'Platform Update' },
  { value: 'esports', label: 'Esports' },
  { value: 'community', label: 'Community' },
];

export interface BlogCategoryEntity {
  id: string;
  name: string;
  slug: BlogCategory;
  featured: boolean;
  sortOrder: number;
  articleCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface BlogTagEntity {
  id: string;
  name: string;
  slug: string;
  articleCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface BlogArticleSeo {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl: string;
  ogImageUrl: string;
  /** Structured social preview override (falls back to meta fields if empty) */
  socialPreview?: {
    title?: string;
    description?: string;
    imageUrl?: string;
  };
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl?: string;
  category: BlogCategory;
  authorId: string;
  authorName: string;
  status: BlogArticleStatus;
  tags: string[];
  publishedAt?: string;
  scheduledPublishAt?: string;
  unpublishedAt?: string;
  /** Whether this article is featured (shown prominently on the blog). */
  featured?: boolean;
  /** Whether this article is pinned to the top of listings. */
  pinned?: boolean;
  createdAt: string;
  updatedAt: string;
  reviewedBy?: string;
  reviewNote?: string;
  statusHistory: ArticleStatusHistory[];
  /** SEO & metadata fields */
  seo?: BlogArticleSeo;
}

/** Lightweight projection used in table listings (no content body). */
export type BlogArticleSummary = Omit<BlogArticle, 'content'>;

// ── Article Versions (Revision History) ─────────────────────────────

export interface ArticleVersionMeta {
  title: string;
  excerpt: string;
  slug: string;
  tags: string[];
  coverImageUrl?: string;
  category: BlogCategory;
}

export interface ArticleVersion {
  id: string;
  articleId: string;
  content: string;
  meta: ArticleVersionMeta;
  editorId: string;
  editorName: string;
  createdAt: string;
  /** 'autosave' | 'manual' | 'checkpoint' */
  source: 'autosave' | 'manual' | 'checkpoint';
}

// ── Notifications ────────────────────────────────────────────────────

export type NotificationChannel = 'in_app' | 'email';

export type BlogNotificationType =
  | 'article_submitted'
  | 'article_approved'
  | 'article_rejected'
  | 'article_revision_requested'
  | 'article_published'
  | 'article_scheduled'
  | 'article_unpublished'
  | 'article_archived'
  | 'article_featured'
  | 'article_pinned'
  | 'article_schedule_cancelled';

export interface BlogNotification {
  id: string;
  recipientId: string;
  /** Role of the recipient at the time of notification */
  role: string;
  type: BlogNotificationType;
  message: string;
  /** Related article ID */
  articleId: string;
  /** Related article title (for display) */
  articleTitle?: string;
  createdAt: string;
  isRead: boolean;
  channel: NotificationChannel;
}

// ── Blog Audit Logs ─────────────────────────────────────────────────

export type BlogAuditAction =
  | 'article_created'
  | 'article_updated'
  | 'article_deleted'
  | 'article_duplicated'
  | 'status_change'
  | 'published'
  | 'unpublished'
  | 'archived'
  | 'scheduled'
  | 'schedule_cancelled'
  | 'schedule_changed'
  | 'featured_toggled'
  | 'pinned_toggled'
  | 'inline_edit'
  | 'unlocked';

export interface BlogAuditLog {
  id: string;
  articleId: string;
  /** Human-readable action label */
  action: BlogAuditAction;
  actorId: string;
  actorName: string;
  role: string;
  ip?: string;
  /** Free-form details about the action (e.g. "Status changed from draft to pending_review") */
  details: string;
  createdAt: string;
}

// ── Media Library ────────────────────────────────────────────────────

export type MediaAssetType = 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp' | 'image/svg+xml';

export const ALLOWED_MEDIA_TYPES: MediaAssetType[] = [
  'image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml',
];

/** Max upload size in bytes (5 MB). */
export const MAX_MEDIA_SIZE = 5 * 1024 * 1024;

export interface MediaAsset {
  id: string;
  ownerId: string;
  ownerName: string;
  filename: string;
  url: string;
  /** File size in bytes. */
  size: number;
  type: MediaAssetType;
  alt?: string;
  width?: number;
  height?: number;
  createdAt: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalRevenue: number;
  pendingWithdrawals: number;
  pendingDeposits: number;
  pendingKYC: number;
  activeMatches: number;
  openDisputes: number;
  openTickets: number;
}

// ── Affiliate System ─────────────────────────────────────────────────

export type AffiliateTier = 'small_creator' | 'big_creator' | 'esport_team';
export type AffiliateStatus = 'active' | 'inactive' | 'suspended';
export type TrafficSource = 'Twitter' | 'YouTube' | 'TikTok' | 'Discord' | 'Instagram' | 'Direct' | 'Other';

export interface AffiliateTierConfig {
  tier: AffiliateTier;
  label: string;
  commissionRate: number; // percentage
  playerBonus: number; // euros
}

export interface Affiliate {
  id: string;
  userId?: string; // null if not assigned to player
  username?: string;
  displayName?: string;
  avatarUrl?: string;
  affiliateCode: string;
  customLink?: string;
  tier: AffiliateTier;
  commissionRate: number;
  playerBonus: number;
  status: AffiliateStatus;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
}

export interface AffiliateClick {
  id: string;
  affiliateId: string;
  ipAddress: string;
  userAgent: string;
  referrer?: string;
  country?: string;
  isUnique: boolean;
  clickedAt: string;
}

export interface AffiliateSignup {
  id: string;
  affiliateId: string;
  userId: string;
  username: string;
  country?: string;
  trafficSource?: TrafficSource;
  signedUpAt: string;
}

export interface AffiliateDeposit {
  id: string;
  affiliateId: string;
  userId: string;
  username: string;
  depositAmount: number;
  isFirstDeposit: boolean;
  commissionEarned: number;
  platformRevenue: number;
  playerBonusGiven: number;
  depositedAt: string;
}

export interface AffiliateMatch {
  id: string;
  affiliateId: string;
  userId: string;
  username: string;
  matchId: string;
  wagerAmount: number;
  matchResult: 'win' | 'loss' | 'cancelled';
  playedAt: string;
}

export interface ReferredUser {
  username: string;
  country?: string;
  trafficSource?: TrafficSource;
  depositAmount: number;
  matchesPlayed: number;
  winrate: number;
  signedUpAt: string;
}

export interface AffiliateAnalytics {
  affiliateId: string;
  affiliateCode: string;
  tier: AffiliateTier;
  
  // Click metrics
  totalClicks: number;
  uniqueClicks: number;
  
  // Signup metrics
  totalSignups: number;
  signupsByCountry: Record<string, number>;
  signupsBySource: Record<TrafficSource, number>;
  
  // Deposit metrics
  totalDeposits: number;
  totalDepositAmount: number;
  avgDepositAmount: number;
  
  // Revenue metrics
  totalCommission: number; // money for affiliate
  totalPlatformRevenue: number; // money for us
  
  // Match metrics
  totalMatchesPlayed: number;
  
  // Conversion metrics
  conversionRateSignup: number; // clicks to signups %
  conversionRateDeposit: number; // signups to deposits %
  
  // RPC & LTV
  rpc: number; // Revenue per click
  ltv: number; // Lifetime value
  
  // User list
  referredUsers: ReferredUser[];
}

export interface AffiliateStats {
  totalAffiliates: number;
  activeAffiliates: number;
  totalClicks: number;
  totalSignups: number;
  totalRevenue: number;
  totalCommissionPaid: number;
  // Enhanced stats with sparklines and trends
  totalTrend: number;
  totalSparkline: number[];
  clicksTrend: number;
  clicksSparkline: number[];
  clicksThisWeek: number;
  signupsTrend: number;
  signupsSparkline: number[];
  signupsThisWeek: number;
  revenueTrend: number;
  revenueSparkline: number[];
  revenueThisMonth: number;
  commissionTrend: number;
  commissionSparkline: number[];
  commissionThisMonth: number;
  platformRevenue: number;
  platformRevenueTrend: number;
  platformRevenueSparkline: number[];
  avgCommissionRate: number;
  commissionRateTrend: number;
  commissionRateSparkline: number[];
  conversionRate: number;
  conversionTrend: number;
  conversionSparkline: number[];
}