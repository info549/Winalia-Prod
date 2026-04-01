"use client";

import React, { useState, useRef } from 'react';
import { X, CheckCircle, XCircle, User, FileText, Calendar, Loader2, ShieldCheck, Mail, IdCard, Home } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { kycRejectSchema, parseForm, FieldError } from '@/lib/validation';
import { formatDate, formatDateTime, getStatusColor } from '@/lib/utils';
import type { KYCSubmission } from '@/types';

const docTypeLabels: Record<string, string> = {
  passport: "Passport",
  national_id: "National ID",
  drivers_license: "Driver's License",
};

interface KycReviewModalProps {
  submission: KYCSubmission;
  onClose: () => void;
  onApprove: () => Promise<void>;
  onReject: (reason: string) => Promise<void>;
  onStatusChange: (status: string) => Promise<void>;
  isSubmitting: boolean;
}

export function KycReviewModal({
  submission,
  onClose,
  onApprove,
  onReject,
  onStatusChange,
  isSubmitting,
}: KycReviewModalProps) {
  const [activeTab, setActiveTab] = useState<1 | 2 | 3>(submission.verificationLevel);
  const [rejectionReason, setRejectionReason] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const handleApprove = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setErrors({});
    await onApprove();
    setRejectionReason('');
  };

  const handleReject = async (e?: React.FormEvent) => {
    e?.preventDefault();

    const result = parseForm(kycRejectSchema, { rejectionReason });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    await onReject(result.data.rejectionReason);
    setRejectionReason('');
  };

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kyc-review-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-2xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="kyc-review-title" className="text-xl font-bold text-gray-900 dark:text-white">
            KYC Review
          </h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close KYC review"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-800">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab(1)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 1
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Mail className="w-4 h-4" />
                Level 1 - Email
              </button>
              <button
                onClick={() => setActiveTab(2)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 2
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <IdCard className="w-4 h-4" />
                Level 2 - ID
              </button>
              <button
                onClick={() => setActiveTab(3)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 3
                    ? 'border-success-500 text-success-600 dark:text-success-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Home className="w-4 h-4" />
                Level 3 - Address
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 1 && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Level 1 - Account Verification</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Basic verification via confirmed email address</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Email Verification</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Email Address</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Verification Status</p>
                    <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400">
                      Email Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 2 && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <IdCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Level 2 - Identity Check</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Upload ID to increase limits and unlock more features</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <User className="w-4 h-4" /> User Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Username</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.username}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.fullName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Date of Birth</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {formatDate(submission.dateOfBirth)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Country</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.country}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        submission.status
                      )}`}
                    >
                      {submission.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Document Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Document Type</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {docTypeLabels[submission.documentType]}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Document Number</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.documentNumber}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">ID Document</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-video rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      <span className="text-xs text-gray-500 dark:text-gray-400">Front</span>
                    </div>
                    {submission.documentBackUrl && (
                      <div className="aspect-video rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <span className="text-xs text-gray-500 dark:text-gray-400">Back</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Selfie Verification</h4>
                <div className="aspect-video rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Selfie with ID</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 3 && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-success-50 to-success-100 dark:from-success-900/20 dark:to-success-800/20 p-4 border border-success-200 dark:border-success-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <Home className="w-5 h-5 text-success-600 dark:text-success-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Level 3 - Address Verification</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Verify residential address to unlock higher limits and cashouts</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Residential Address</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.fullName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Country</p>
                    <p className="font-medium text-gray-900 dark:text-white">{submission.country}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Proof of Address</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Utility bill, bank statement, or government document</p>
                <div className="aspect-video rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Address Proof Document</span>
                </div>
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
            <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Timeline
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Submitted At</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {formatDateTime(submission.submittedAt)}
                </p>
              </div>
              {submission.reviewedAt && (
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Reviewed At</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {formatDateTime(submission.reviewedAt)}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Status Control */}
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
            <label className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">
              Update Status
            </label>
            <select
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white"
              value={submission.status}
              onChange={(e) => onStatusChange(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="not_submitted">Not Submitted</option>
              <option value="pending">Pending Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* Actions (only for pending submissions) */}
          {submission.status === 'pending' && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="rejectionReason"
                  className="text-sm text-gray-500 dark:text-gray-400"
                >
                  Rejection Reason (Required for rejection)
                </label>
                <textarea
                  id="rejectionReason"
                  className={`mt-1 w-full rounded-lg border ${
                    errors.rejectionReason ? 'border-error-500' : 'border-gray-200 dark:border-gray-700'
                  } bg-transparent p-3 text-sm outline-none focus:border-brand-500 dark:border-gray-800 dark:text-white`}
                  rows={2}
                  placeholder="Enter reason for rejection (required for rejection)..."
                  value={rejectionReason}
                  onChange={(e) => {
                    setRejectionReason(e.target.value);
                    if (errors.rejectionReason) setErrors((prev) => ({ ...prev, rejectionReason: '' }));
                  }}
                  aria-invalid={!!errors.rejectionReason}
                  aria-describedby={errors.rejectionReason ? 'rejectionReason-error' : undefined}
                />
                <FieldError field="rejectionReason" errors={errors} />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleApprove}
                  disabled={isSubmitting}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-2 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Approve KYC
                    </>
                  )}
                </button>
                <button
                  onClick={handleReject}
                  disabled={isSubmitting}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-error-500 px-4 py-2 text-sm font-medium text-white hover:bg-error-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      Reject KYC
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
