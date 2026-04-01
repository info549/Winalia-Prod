import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import type { Affiliate, AffiliateTier } from '@/types';

// ── Typed action map ──────────────────────────────────────────────────
type AffiliatesDispatch =
  | { type: 'UPDATE_AFFILIATE'; affiliateId: string; updates: Partial<Affiliate> }
  | { type: 'UPDATE_STATUS'; affiliateId: string; status: Affiliate['status'] }
  | { type: 'UPDATE_TIER'; affiliateId: string; tier: AffiliateTier; commissionRate: number }
  | { type: 'UPDATE_LINK'; affiliateId: string; customLink: string }
  | { type: 'ROLLBACK'; affiliates: Affiliate[] };

interface UseAffiliateActionsOptions {
  affiliates: Affiliate[];
  dispatch: React.Dispatch<AffiliatesDispatch>;
}

export function useAffiliateActions({ affiliates, dispatch }: UseAffiliateActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<AffiliatesDispatch>(dispatch);

  // Update affiliate status
  const updateStatus = useCallback(
    async (affiliateId: string, status: Affiliate['status']): Promise<boolean> => {
      const affiliate = affiliates.find(a => a.id === affiliateId);
      
      return run({
        optimistic: {
          type: 'UPDATE_STATUS',
          affiliateId,
          status,
        },
        rollback: { type: 'ROLLBACK', affiliates: [...affiliates] },
        toast: { 
          title: 'Status Updated', 
          message: `${affiliate?.username} is now ${status}` 
        },
        errorToast: { title: 'Update Failed', message: 'Failed to update affiliate status' },
      });
    },
    [run, affiliates]
  );

  // Update affiliate tier and commission
  const updateTier = useCallback(
    async (affiliateId: string, tier: AffiliateTier, commissionRate: number): Promise<boolean> => {
      const affiliate = affiliates.find(a => a.id === affiliateId);
      
      return run({
        optimistic: {
          type: 'UPDATE_TIER',
          affiliateId,
          tier,
          commissionRate,
        },
        rollback: { type: 'ROLLBACK', affiliates: [...affiliates] },
        toast: { 
          title: 'Tier Updated', 
          message: `${affiliate?.username} tier updated to ${tier}` 
        },
        errorToast: { title: 'Update Failed', message: 'Failed to update affiliate tier' },
      });
    },
    [run, affiliates]
  );

  // Update custom affiliate link
  const updateLink = useCallback(
    async (affiliateId: string, customLink: string): Promise<boolean> => {
      const affiliate = affiliates.find(a => a.id === affiliateId);
      
      return run({
        optimistic: {
          type: 'UPDATE_LINK',
          affiliateId,
          customLink,
        },
        rollback: { type: 'ROLLBACK', affiliates: [...affiliates] },
        toast: { 
          title: 'Link Updated', 
          message: `Affiliate link updated for ${affiliate?.username}` 
        },
        errorToast: { title: 'Update Failed', message: 'Failed to update affiliate link' },
      });
    },
    [run, affiliates]
  );

  // Update general affiliate info
  const updateAffiliate = useCallback(
    async (affiliateId: string, updates: Partial<Affiliate>): Promise<boolean> => {
      const affiliate = affiliates.find(a => a.id === affiliateId);
      
      return run({
        optimistic: {
          type: 'UPDATE_AFFILIATE',
          affiliateId,
          updates,
        },
        rollback: { type: 'ROLLBACK', affiliates: [...affiliates] },
        toast: { 
          title: 'Affiliate Updated', 
          message: `${affiliate?.username} updated successfully` 
        },
        errorToast: { title: 'Update Failed', message: 'Failed to update affiliate' },
      });
    },
    [run, affiliates]
  );

  return {
    updateStatus,
    updateTier,
    updateLink,
    updateAffiliate,
    isSubmitting,
    error,
  };
}
