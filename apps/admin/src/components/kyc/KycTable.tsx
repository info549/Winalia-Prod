import React from 'react';
import { Eye, ShieldCheck } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { formatDate, getStatusColor } from '@/lib/utils';
import type { KYCSubmission } from '@/types';

const docTypeLabels: Record<string, string> = {
  passport: "Passport",
  national_id: "National ID",
  drivers_license: "Driver's License",
};

interface KycTableProps {
  submissions: KYCSubmission[];
  searchQuery: string;
  statusFilter: string;
  onViewSubmission: (submission: KYCSubmission) => void;
}

export function KycTable({
  submissions,
  searchQuery,
  statusFilter,
  onViewSubmission,
}: KycTableProps) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[640px]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">User</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Full Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Level</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Document</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Country</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Submitted</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {submissions.length === 0 ? (
              <tr>
                <td colSpan={8}>
                  <EmptyState
                    illustration={ShieldCheck}
                    label="No KYC submissions found"
                    description={
                      searchQuery || statusFilter !== 'all'
                        ? "No KYC submissions match your current filters. Try adjusting your search or filter criteria."
                        : "No KYC submissions have been received yet."
                    }
                  />
                </td>
              </tr>
            ) : (
              submissions.map((kyc) => (
                <tr
                  key={kyc.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900 dark:text-white">{kyc.username}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{kyc.email}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-900 dark:text-white">{kyc.fullName}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        kyc.verificationLevel === 1
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400'
                          : kyc.verificationLevel === 2
                          ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400'
                          : 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400'
                      }`}
                    >
                      {kyc.verificationLevel === 1 && 'Level 1 - Email'}
                      {kyc.verificationLevel === 2 && 'Level 2 - ID'}
                      {kyc.verificationLevel === 3 && 'Level 3 - Address'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                    {docTypeLabels[kyc.documentType]}
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{kyc.country}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        kyc.status
                      )}`}
                    >
                      {kyc.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                    {formatDate(kyc.submittedAt)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onViewSubmission(kyc)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
                      aria-label="Review KYC submission"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
