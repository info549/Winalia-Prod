import { z } from 'zod';

// ── Shared primitives ────────────────────────────────────────────────

export const requiredString = (field: string) =>
  z.string().trim().min(1, `${field} is required`);

export const optionalString = z.string().trim().optional().or(z.literal(''));

export const positiveNumber = (field: string) =>
  z.number({ error: `${field} must be a number` }).positive({ error: `${field} must be greater than 0` });

export const emailField = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .email('Please enter a valid email address');

// ── Ban User ─────────────────────────────────────────────────────────

export const banDurationValues = ['24h', '3d', '1w', 'lifetime'] as const;

export const banUserSchema = z.object({
  duration: z.enum(banDurationValues, { error: 'Please select a ban duration' }),
  reason: requiredString('Ban reason'),
});

export type BanUserInput = z.infer<typeof banUserSchema>;

// ── Adjust W-Coins ───────────────────────────────────────────────────

export const adjustWCoinsSchema = z.object({
  amount: positiveNumber('Amount'),
  note: requiredString('Note'),
});

export type AdjustWCoinsInput = z.infer<typeof adjustWCoinsSchema>;

/** Refinement: when removing, amount must not exceed balance */
export function adjustWCoinsWithBalance(balance: number) {
  return adjustWCoinsSchema.refine(
    (data) => data.amount <= balance,
    { message: 'Insufficient balance', path: ['amount'] }
  );
}

// ── Edit User ────────────────────────────────────────────────────────

export const editUserSchema = z.object({
  displayName: requiredString('Display name'),
  epicId: optionalString,
});

export type EditUserInput = z.infer<typeof editUserSchema>;

// ── Transaction Notes (approve / reject) ─────────────────────────────

export const transactionApproveSchema = z.object({
  adminNote: optionalString,
});

export const transactionRejectSchema = z.object({
  adminNote: requiredString('Rejection reason'),
});

export type TransactionApproveInput = z.infer<typeof transactionApproveSchema>;
export type TransactionRejectInput = z.infer<typeof transactionRejectSchema>;

// ── Staff Form ───────────────────────────────────────────────────────

export const staffRoleValues = ['management', 'admin', 'moderator', 'journalist'] as const;

export const staffFormSchema = z.object({
  name: requiredString('Name'),
  email: emailField,
  role: z.enum(staffRoleValues, { error: 'Please select a role' }),
});

/** Edit mode: name/email are read-only, only role is validated */
export const staffEditSchema = z.object({
  role: z.enum(staffRoleValues, { error: 'Please select a role' }),
});

export type StaffFormInput = z.infer<typeof staffFormSchema>;
export type StaffEditInput = z.infer<typeof staffEditSchema>;

// ── KYC Rejection ────────────────────────────────────────────────────

export const kycRejectSchema = z.object({
  rejectionReason: requiredString('Rejection reason'),
});

export type KycRejectInput = z.infer<typeof kycRejectSchema>;

// ── Support Reply ────────────────────────────────────────────────────

export const supportReplySchema = z.object({
  message: requiredString('Reply message'),
});

export type SupportReplyInput = z.infer<typeof supportReplySchema>;

// ── Adjust Balance (wallets page) ────────────────────────────────────

export const adjustBalanceSchema = z.object({
  amount: positiveNumber('Amount'),
  note: requiredString('Note'),
});

export type AdjustBalanceInput = z.infer<typeof adjustBalanceSchema>;

// ── Shop Product ────────────────────────────────────────────────────

export const shopItemTypeValues = [
  'avatar', 'team_avatar', 'name_color', 'name_effect',
  'decoration', 'boost', 'sticker', 'token', 'battle_pass',
] as const;

export const shopStatusValues = ['active', 'hidden', 'upcoming', 'archived'] as const;
export const shopRarityValues = ['Epic', 'Legendary', 'Mythical'] as const;
export const shopCurrencyValues = ['coins', 'cash'] as const;
export const shopInventoryTypeValues = ['unlimited', 'limited'] as const;

export const shopProductSchema = z.object({
  title: requiredString('Title'),
  description: requiredString('Description'),
  type: z.enum(shopItemTypeValues, { error: 'Please select a product type' }),
  status: z.enum(shopStatusValues, { error: 'Please select a status' }),
  rarity: z.enum(shopRarityValues).optional(),
  collection: optionalString,
  tags: z.array(z.string()).optional(),
});

export type ShopProductInput = z.infer<typeof shopProductSchema>;

export const shopCurrencyCodeValues = ['W-Coins', 'USD', 'EUR'] as const;
export const shopPriceVisibilityValues = ['visible', 'hidden', 'login_only'] as const;
export const shopDiscountTypeValues = ['percentage', 'absolute'] as const;

export const shopPriceEntrySchema = z.object({
  currency: z.enum(shopCurrencyCodeValues, { error: 'Please select a currency' }),
  amount: z.number({ error: 'Amount must be a number' }).min(0, 'Amount cannot be negative'),
});

export const shopDiscountSchema = z.object({
  type: z.enum(shopDiscountTypeValues, { error: 'Please select a discount type' }),
  value: z.number().positive('Discount value must be greater than 0'),
  label: requiredString('Discount label'),
  startAt: requiredString('Start date'),
  endAt: requiredString('End date'),
  isActive: z.boolean(),
}).refine(
  (d) => d.type !== 'percentage' || (d.value > 0 && d.value <= 100),
  { message: 'Percentage must be between 1 and 100', path: ['value'] }
).refine(
  (d) => new Date(d.startAt) < new Date(d.endAt),
  { message: 'End date must be after start date', path: ['endAt'] }
);

export const shopPricingSchema = z.object({
  prices: z.array(shopPriceEntrySchema).min(1, 'At least one price is required'),
  isFreePromo: z.boolean(),
  freePromoReason: optionalString,
  priceVisibility: z.enum(shopPriceVisibilityValues, { error: 'Please select visibility' }),
}).refine(
  (d) => !d.isFreePromo || (d.freePromoReason && d.freePromoReason.trim().length > 0),
  { message: 'Reason is required for free promos', path: ['freePromoReason'] }
).refine(
  (d) => d.isFreePromo || d.prices.every(p => p.amount > 0),
  { message: 'All prices must be greater than 0 unless free promo', path: ['prices'] }
);

export type ShopPriceEntryInput = z.infer<typeof shopPriceEntrySchema>;
export type ShopDiscountInput = z.infer<typeof shopDiscountSchema>;
export type ShopPricingInput = z.infer<typeof shopPricingSchema>;

export const shopInventorySchema = z.object({
  inventoryType: z.enum(shopInventoryTypeValues, { error: 'Please select inventory type' }),
  stockTotal: z.number().int().min(1, 'Stock must be at least 1').optional(),
}).refine(
  (data) => data.inventoryType === 'unlimited' || (data.stockTotal !== undefined && data.stockTotal > 0),
  { message: 'Stock total is required for limited inventory', path: ['stockTotal'] }
);

export type ShopInventoryInput = z.infer<typeof shopInventorySchema>;

export const shopAssetSchema = z.object({
  url: requiredString('Asset URL'),
  alt: requiredString('Alt text'),
  isPrimary: z.boolean().default(false),
});

export type ShopAssetInput = z.infer<typeof shopAssetSchema>;

// ── Shop Taxonomy ────────────────────────────────────────────────────

export const shopCategorySchema = z.object({
  name: requiredString('Name'),
  slug: requiredString('Slug'),
  icon: requiredString('Icon'),
  description: optionalString,
  status: z.enum(['active', 'hidden'], { error: 'Please select a status' }),
});

export type ShopCategoryInput = z.infer<typeof shopCategorySchema>;

export const shopCollectionSchema = z.object({
  name: requiredString('Name'),
  slug: requiredString('Slug'),
  description: optionalString,
  coverImage: optionalString,
  featured: z.boolean().default(false),
  status: z.enum(['active', 'hidden', 'upcoming', 'archived'], { error: 'Please select a status' }),
  timeframeStart: optionalString,
  timeframeEnd: optionalString,
});

export type ShopCollectionInput = z.infer<typeof shopCollectionSchema>;

// ── Profile Form ─────────────────────────────────────────────────────

export const profileFormSchema = z.object({
  firstName: requiredString('First name'),
  lastName: requiredString('Last name'),
  email: emailField,
});

export type ProfileFormInput = z.infer<typeof profileFormSchema>;

// ── Security Form ────────────────────────────────────────────────────

export const securityFormSchema = z.object({
  currentPassword: requiredString('Current password'),
  newPassword: requiredString('New password')
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: requiredString('Confirm password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type SecurityFormInput = z.infer<typeof securityFormSchema>;