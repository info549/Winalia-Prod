import React from 'react';
import { Eye, AlertTriangle } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import type { Dispute } from '@/types';

const modeLabels: Record<string, string> = {
  box_fight: "Box Fight",
  zone_wars: "Zone Wars",
  realistic: "Realistic",
  build: "Build Fight",
};

interface DisputesTableProps {
  disputes: Dispute[];
  searchQuery: string;
  statusFilter: string;
  onViewDispute: (dispute: Dispute) => void;
}

export function DisputesTable({
  disputes,
  searchQuery,
  statusFilter,
  onViewDispute,
}: DisputesTableProps) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[800px]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Dispute ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Reporter</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Match Details</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Reason</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Created</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {disputes.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <EmptyState
                    illustration={AlertTriangle}
                    label="No disputes found"
                    description={
                      searchQuery || statusFilter !== 'all'
                        ? "No disputes match your current filters."
                        : "No disputes have been reported yet."
                    }
                  />
                </td>
              </tr>
            ) : (
              disputes.map((dispute) => (
                <tr
                  key={dispute.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
                      #{dispute.id.slice(0, 8)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {dispute.reporterUsername}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      vs {dispute.reportedUsername}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {modeLabels[dispute.match.mode] || dispute.match.mode}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {dispute.match.wagerAmount} W
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-700 dark:text-gray-300 max-w-xs truncate">
                      {dispute.reason}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        dispute.status
                      )}`}
                    >
                      {dispute.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                    {formatDateTime(dispute.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onViewDispute(dispute)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
                      aria-label="View dispute details"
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
