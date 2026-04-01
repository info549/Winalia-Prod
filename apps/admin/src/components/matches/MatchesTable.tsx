import React from 'react';
import { Eye, Trophy } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import type { Match } from '@/types';

const modeLabels: Record<string, string> = {
  box_fight: "Box Fight",
  zone_wars: "Zone Wars",
  realistic: "Realistic",
  build: "Build Fight",
};

interface MatchesTableProps {
  matches: Match[];
  searchQuery: string;
  statusFilter: string;
  onViewMatch: (match: Match) => void;
}

export function MatchesTable({
  matches,
  searchQuery,
  statusFilter,
  onViewMatch,
}: MatchesTableProps) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[800px]">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Match ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Players</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Mode</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Wager</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Status</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Created</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {matches.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <EmptyState
                    illustration={Trophy}
                    label="No matches found"
                    description={
                      searchQuery || statusFilter !== 'all'
                        ? "No matches match your current filters."
                        : "No matches have been created yet."
                    }
                  />
                </td>
              </tr>
            ) : (
              matches.map((match) => (
                <tr
                  key={match.id}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="px-4 py-3">
                    <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
                      #{match.id.slice(0, 8)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {match.player1Username}
                        </p>
                        {match.player2Username && (
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            vs {match.player2Username}
                          </p>
                        )}
                      </div>
                      {match.winnerId && (
                        <Trophy className="w-4 h-4 text-warning-500" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                    {modeLabels[match.mode] || match.mode}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-medium text-brand-600 dark:text-brand-400">
                      {match.wagerAmount} W
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        match.status
                      )}`}
                    >
                      {match.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                    {formatDateTime(match.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onViewMatch(match)}
                      className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
                      aria-label="View match details"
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
