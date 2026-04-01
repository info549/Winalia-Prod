import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';
import type { Dispute } from '@/types';

interface DisputeRibbonProps {
  dispute: Dispute;
}

export function DisputeRibbon({ dispute }: DisputeRibbonProps) {
  return (
    <div className="rounded-xl bg-error-50 dark:bg-error-950/30 border border-error-200 dark:border-error-800 p-4">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-error-100 dark:bg-error-900/50">
          <AlertTriangle className="w-5 h-5 text-error-700 dark:text-error-400" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-error-950 dark:text-error-100 mb-1">Dispute Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-error-800 dark:text-error-300">Reporter</p>
              <p className="font-medium text-error-950 dark:text-error-200">{dispute.reporterUsername}</p>
            </div>
            <div>
              <p className="text-error-800 dark:text-error-300">Reported Player</p>
              <p className="font-medium text-error-950 dark:text-error-200">{dispute.reportedUsername}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-error-800 dark:text-error-300">Reason</p>
              <p className="font-medium text-error-950 dark:text-error-200">{dispute.reason}</p>
            </div>
            <div>
              <p className="text-error-800 dark:text-error-300">Reported At</p>
              <p className="font-medium text-error-950 dark:text-error-200">
                {formatDateTime(dispute.createdAt)}
              </p>
            </div>
            {dispute.resolvedAt && (
              <div>
                <p className="text-error-800 dark:text-error-300">Resolved At</p>
                <p className="font-medium text-error-950 dark:text-error-200">
                  {formatDateTime(dispute.resolvedAt)}
                </p>
              </div>
            )}
          </div>
          {dispute.resolution && (
            <div className="mt-3 pt-3 border-t border-error-200 dark:border-error-800">
              <p className="text-error-800 dark:text-error-300 text-sm">Resolution</p>
              <p className="font-medium text-error-950 dark:text-error-200">{dispute.resolution}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
