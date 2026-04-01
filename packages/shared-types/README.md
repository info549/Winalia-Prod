# @winalia/shared-types

Planned workspace package for TypeScript interfaces shared between `apps/web` and `apps/admin`.

> **Status:** Draft — no code yet. This README documents the planned module structure and the differences that must be reconciled before extracting types.

---

## Planned Module Structure

```
packages/shared-types/
├── src/
│   ├── user.ts          # BaseUser, UserStatus, KYCStatus, PremiumTier, Platform
│   ├── match.ts         # BaseMatch, MatchStatus, MatchMode, MatchType, Player
│   ├── transaction.ts   # BaseTransaction, TransactionStatus, PaymentMethod
│   ├── wallet.ts        # WalletBalance, PaymentMethod (shared)
│   ├── kyc.ts           # KYCSubmission, DocumentType
│   ├── support.ts       # SupportTicket, TicketMessage, TicketStatus, TicketPriority
│   ├── dispute.ts       # Dispute, DisputeEvidence, DisputeStatus
│   ├── staff.ts         # StaffRole, StaffMember, AdminUser
│   ├── profit.ts        # ProfitsSummary, MatchProfit, ShopProfit, etc.
│   ├── enums.ts         # Shared string-literal unions & enum constants
│   └── index.ts         # Barrel export
├── package.json
├── tsconfig.json
└── README.md
```

### package.json (planned)

```json
{
  "name": "@winalia/shared-types",
  "version": "0.0.1",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

Apps will consume via workspace dependency:

```json
"dependencies": {
  "@winalia/shared-types": "workspace:*"
}
```

---

## Overlapping Interfaces — Current State

### 1. User

| Field | Admin (`types/index.ts`) | Web Auth (`lib/(auth)/types.ts`) | Web Index (`types/index.ts`) | Web Profile (`types/profile.ts`) |
|-------|--------------------------|----------------------------------|------------------------------|----------------------------------|
| `id` | `string` | `string` | `string` | `string` |
| `username` | `string` | `string` | `string` | — |
| `displayName` | `string` | — | — | `string` |
| `email` | `string` | `string` | `string` | `string` |
| `epicId` | `string` | `string?` | — | `epicUsername: string \| null` |
| `avatar` | `avatarUrl?: string` | `avatar?: string` | — | `avatarUrl: string \| null` |
| `balance` | `number` | — | `number` | — |
| `platform` | `Platform?` | `string?` | — | — |
| `region` | `string?` | `string?` | — | — |
| `createdAt` | `string` | `string` | `Date` | `joinedAt: string` |
| `updatedAt` | — | `string` | — | — |
| `dateOfBirth` | — | `string` | — | — |
| `status` | `UserStatus` | — | — | — |
| `kycStatus` | `KYCStatus` | — | — | — |
| `premiumTier` | `PremiumTier` | — | — | — |
| `totalDeposits` | `number` | — | — | — |
| `totalWithdrawals` | `number` | — | — | — |
| `totalMatches` | `number` | — | — | — |
| `winRate` | `number` | — | — | — |
| `lastLoginAt` | `string?` | — | — | — |
| `country` | `string?` | — | — | `countryFlag: string \| null` |
| `ipAddress` | `string?` | — | — | — |
| `elo` | `number?` | — | — | — |
| `banInfo` | `BanInfo?` | — | — | — |
| `socials` | — | — | — | `UserSocial[]` |
| `bio` | — | — | — | `string?` |
| `nameColor` | — | — | — | `string?` |
| `decoration` | — | — | — | `string?` |

**Reconciliation plan:**
- Create `BaseUser` with shared fields: `id`, `username`, `email`, `createdAt`
- `AdminUser extends BaseUser` adds admin-only fields (`status`, `kycStatus`, `banInfo`, `ipAddress`, aggregates)
- `WebUser extends BaseUser` adds client-only fields (`dateOfBirth`, `updatedAt`)
- `UserProfile extends BaseUser` adds display fields (`socials`, `bio`, `nameColor`)
- Normalize `avatarUrl` vs `avatar` → use `avatarUrl: string | null`
- Normalize `epicId` vs `epicUsername` → use `epicId: string | null`
- Normalize `createdAt` → use `string` (ISO 8601) everywhere

### 2. Match

| Field | Admin (`types/index.ts`) | Web Flowchart (`types/match.ts`) | Web Index (`types/index.ts`) |
|-------|--------------------------|----------------------------------|------------------------------|
| `id` | `string` | `string` | `string` |
| `status` | `MatchStatus` (string union) | `MatchStatus` (enum) | `'upcoming' \| 'live' \| 'finished'` |
| `type` | `MatchType` | — | — |
| `mode` | `MatchMode \| string` | `gameMode: string` | — |
| `players` | `player1Id/player2Id` | `host: Player`, `opponent?: Player` | — |
| `wager` | `wagerAmount: number` | `entryFee: number`, `prize: number` | — |
| `visibility` | `isPrivate: boolean` | `MatchVisibility` (enum) | — |
| `winner` | `winnerId?: string` | `winner?: Player` | — |
| `elo` | `eloGained?: number` | — | — |
| `evidence` | `evidenceUrls?: string[]` | — | — |
| `timestamps` | `createdAt`, `startedAt?`, `completedAt?` | `createdAt`, + deadline dates | `startTime: Date` |
| `timers` | — | `acceptanceDeadline?`, `joinDeadline?`, `victoryResponseDeadline?` | — |
| `declarations` | — | `hostDeclaration?`, `opponentDeclaration?` | — |
| `rematch` | — | `rematchRequested`, `rematchMatchId?` | — |
| `teams` | — | `teams?: Team[]` | `homeTeam`, `awayTeam` |
| `odds` | — | — | `homeOdds`, `awayOdds`, `drawOdds?` |

**Reconciliation plan:**
- The web `types/index.ts` `Match` is a legacy betting type (odds, homeTeam/awayTeam) — likely dead code, not the real match type
- The web `types/match.ts` `Match` is the real Fortnite cash-match type
- Create `BaseMatch` with shared fields: `id`, `status`, `gameMode`, `createdAt`
- `AdminMatch extends BaseMatch` adds admin-only fields (`evidenceUrls`, `eloGained`, flat player IDs)
- `WebMatch extends BaseMatch` adds client-only fields (timers, declarations, rematch, loadout)
- Unify `MatchStatus` as a string union (admin style) — enums don't serialize well across API boundaries
- Unify `wagerAmount` / `entryFee` → use `entryFee` + computed `prize`

### 3. Transaction

| Field | Admin `ManualDeposit` | Admin `Withdrawal` | Web `Transaction` |
|-------|----------------------|--------------------|--------------------|
| `id` | `string` | `string` | `string` |
| `userId` | `string` | `string` | — |
| `username` | `string` | `string` | — |
| `amount` | `number` | `number` | `number` |
| `type` | — (implicit deposit) | — (implicit withdrawal) | `TransactionType` (`'earning' \| 'deposit' \| 'withdrawal' \| 'purchase'`) |
| `status` | `TransactionStatus` | `TransactionStatus` | `TransactionStatus` |
| `method` | `paymentMethod: string` | `paymentMethod: string` | `method: string` |
| `date` | `createdAt: string` | `createdAt: string` | `date: string` |
| `adminNote` | `string?` | `string?` | — |
| `processedAt` | `string?` | `string?` | — |
| `processedBy` | `string?` | `string?` | — |
| `description` | — | — | `string?` |
| `transactionRef` | `string` | — | — |
| `proofUrl` | `string?` | — | — |
| `destinationAddress` | — | `string` | — |
| `paymentDetails` | — | `string` | — |

**Reconciliation plan:**
- Create `BaseTransaction` with shared fields: `id`, `amount`, `status`, `method`, `createdAt`
- Admin `TransactionStatus` has 6 values; web has 4 — unify to the superset
- Admin `PaymentMethod` includes `'crypto'`; web uses `'card' | 'paypal' | 'bank'` — unify to superset
- `AdminDeposit extends BaseTransaction` adds `userId`, `username`, `adminNote`, `processedBy`, `proofUrl`
- `AdminWithdrawal extends BaseTransaction` adds `destinationAddress`, `paymentDetails`
- `WebTransaction extends BaseTransaction` adds `type`, `description`

### 4. Other Shared Enums / Types

| Type | Admin | Web | Notes |
|------|-------|-----|-------|
| `TransactionStatus` | 6 values (+ `processing`, `approved`) | 4 values | Admin is superset |
| `PaymentMethod` | `'bank_transfer' \| 'paypal' \| 'crypto' \| 'card'` | `'card' \| 'paypal' \| 'bank'` | Normalize `bank` ↔ `bank_transfer`, add `crypto` |
| `KYCStatus` | 4 values | — | Admin-only for now |
| `PremiumTier` | `'none' \| 'plus' \| 'premium'` | Defined in `types/premium` | Should unify |
| `Platform` | `'PC' \| 'PlayStation' \| 'Xbox' \| 'Nintendo Switch'` | `string` | Promote to shared enum |
| `TicketStatus` | 4 values | — | Admin-only for now |
| `StaffRole` | 3 values | — | Admin-only |

---

## Migration Strategy

### Phase 1 — Create Package (this step)
1. Create `packages/shared-types/` with `package.json` and `tsconfig.json`
2. Define `BaseUser`, `BaseMatch`, `BaseTransaction` with only the truly shared fields
3. Define shared enums: `TransactionStatus`, `PaymentMethod`, `Platform`, `PremiumTier`

### Phase 2 — Admin Adoption
1. Import base types from `@winalia/shared-types`
2. Extend them: `interface User extends BaseUser { /* admin-specific fields */ }`
3. Replace inline enum unions with shared ones
4. Run `tsc --noEmit` to verify

### Phase 3 — Web Adoption
1. Import base types from `@winalia/shared-types`
2. Extend them for web-specific interfaces
3. Remove duplicate type definitions
4. Consolidate the three separate `User` types (auth, index, profile) into one that extends `BaseUser`

### Phase 4 — Cleanup
1. Remove dead/legacy types (e.g., web `types/index.ts` betting `Match`)
2. Add zod schemas in shared-types for runtime validation
3. Generate API contract types from shared base

---

## Key Decisions to Make

1. **Date format**: `string` (ISO 8601) vs `Date` — recommend `string` for JSON serialization
2. **Enum style**: String unions (admin) vs TypeScript enums (web `match.ts`) — recommend string unions for better JSON compat
3. **Naming**: `avatarUrl` vs `avatar`, `epicId` vs `epicUsername` — pick one, alias the other
4. **Nullability**: `undefined` (admin) vs `null` (web profile) — recommend `T | null` for DB compat, `T | undefined` for optional props
5. **`displayName`**: Only admin has it; web uses `username` — keep both, `displayName` defaults to `username`
