import { useCallback } from 'react';
import { useOptimisticAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';
import type { KYCSubmission, KYCStatus } from '@/types';

// ── Typed action map ──────────────────────────────────────────────────
type KycDispatch =
  | { type: 'UPDATE_STATUS'; kycId: string; status: KYCStatus; reviewedBy?: string; reviewedAt?: string; rejectionReason?: string }
  | { type: 'ROLLBACK'; kyc: KYCSubmission[] };

interface UseKycActionsOptions {
  kycSubmissions: KYCSubmission[];
  dispatch: React.Dispatch<KycDispatch>;
}

export function useKycActions({ kycSubmissions, dispatch }: UseKycActionsOptions) {
  const { run, isSubmitting, error } = useOptimisticAction<KycDispatch>(dispatch);
  const { addToast } = useToast();

  // Approve KYC submission
  const approveKYC = useCallback(
    async (kycId: string): Promise<boolean> => {
      const kyc = kycSubmissions.find(k => k.id === kycId);
      const now = new Date().toISOString();

      return run({
        optimistic: { type: 'UPDATE_STATUS', kycId, status: 'approved', reviewedBy: 'Admin', reviewedAt: now },
        rollback: { type: 'ROLLBACK', kyc: [...kycSubmissions] },
        toast: { title: 'KYC Approved', message: `${kyc?.username} has been verified` },
        errorToast: { title: 'Approval Failed', message: 'Failed to approve KYC' },
      });
    },
    [run, kycSubmissions]
  );

  // Reject KYC submission
  const rejectKYC = useCallback(
    async (kycId: string, rejectionReason: string): Promise<boolean> => {
      if (!rejectionReason.trim()) {
        addToast({ type: 'error', title: 'Validation Error', message: 'Rejection reason is required' });
        return false;
      }

      const kyc = kycSubmissions.find(k => k.id === kycId);
      const now = new Date().toISOString();

      return run({
        optimistic: { type: 'UPDATE_STATUS', kycId, status: 'rejected', reviewedBy: 'Admin', reviewedAt: now, rejectionReason },
        rollback: { type: 'ROLLBACK', kyc: [...kycSubmissions] },
        toast: { title: 'KYC Rejected', message: `${kyc?.username}'s submission has been rejected` },
        errorToast: { title: 'Rejection Failed', message: 'Failed to reject KYC' },
      });
    },
    [run, kycSubmissions, addToast]
  );

  // Update KYC status directly
  const updateStatus = useCallback(
    async (kycId: string, status: KYCStatus): Promise<boolean> => {
      const kyc = kycSubmissions.find(k => k.id === kycId);
      const now = new Date().toISOString();

      return run({
        optimistic: { type: 'UPDATE_STATUS', kycId, status, reviewedBy: 'Admin', reviewedAt: now },
        rollback: { type: 'ROLLBACK', kyc: [...kycSubmissions] },
        toast: { title: 'Status Updated', message: `KYC status changed to ${status}` },
        errorToast: { title: 'Update Failed', message: 'Failed to update KYC status' },
      });
    },
    [run, kycSubmissions]
  );

  return {
    approveKYC,
    rejectKYC,
    updateStatus,
    isSubmitting,
    error,
  };
}
