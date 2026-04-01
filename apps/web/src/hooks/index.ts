/**
 * Hooks Index
 * Central barrel export for all custom hooks
 */

// App
export * from './(app)/matches';
export * from './(app)/premium';
export * from './(app)/profile';

// Individual hooks
export { useAffiliates } from './(app)/affiliates/useAffiliates';
export { useBattlePass } from './(app)/battle-pass/useBattlePass';
export { useClaimBattlePassReward } from './(app)/battle-pass/useClaimBattlePassReward';
export { useDebounce } from './(shared)/useDebounce';
export { useInventory } from './(app)/inventory/useInventory';
export { useMatchTimer } from './(app)/matches/useMatchTimer';
export { useProfileStats } from './(app)/stats/useProfileStats';
export { useRankings, useRankingsStats } from './(app)/rankings/useRankings';
export { useReferrals } from './(app)/referrals/useReferrals';
export { useShop, usePurchase, useSendGift } from './(app)/shop/useShop';
export { useTeams, useCreateTeam, useAcceptInvite, useDeclineInvite, useDeleteTeam } from './(app)/teams/useTeams';
export { useUseInventoryItem } from './(app)/inventory/useUseInventoryItem';
export { useWallet, useDeposit, useWithdraw } from './(app)/wallet/useWallet';
export { useWatch } from './(app)/watch/useWatch';