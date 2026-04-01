import React from 'react';
import Link from 'next/link';
import { AlertTriangle, Clock, User } from 'lucide-react';

interface Dispute {
  id: string;
  matchId: string;
  reporter: string;
  reported: string;
  reason: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  status: 'open' | 'in_review' | 'resolved';
}

const mockDisputes: Dispute[] = [
  {
    id: '1',
    matchId: 'M123',
    reporter: 'Player1',
    reported: 'Player2',
    reason: 'Cheating suspected',
    priority: 'urgent',
    createdAt: new Date(Date.now() - 10 * 60000),
    status: 'open',
  },
  {
    id: '2',
    matchId: 'M124',
    reporter: 'TeamAlpha',
    reported: 'TeamBeta',
    reason: 'Match result dispute',
    priority: 'high',
    createdAt: new Date(Date.now() - 25 * 60000),
    status: 'in_review',
  },
  {
    id: '3',
    matchId: 'M125',
    reporter: 'User123',
    reported: 'User456',
    reason: 'Toxic behavior',
    priority: 'medium',
    createdAt: new Date(Date.now() - 45 * 60000),
    status: 'open',
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'urgent':
      return 'bg-error-100 dark:bg-error-900/20 text-error-700 dark:text-error-400 border-error-200 dark:border-error-800';
    case 'high':
      return 'bg-warning-100 dark:bg-warning-900/20 text-warning-700 dark:text-warning-400 border-warning-200 dark:border-warning-800';
    case 'medium':
      return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800';
    default:
      return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-700';
  }
};

const formatTimeAgo = (date: Date) => {
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

export function DisputeQueueWidget() {
  const openDisputes = mockDisputes.filter(d => d.status === 'open');

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-warning-100 dark:bg-warning-500/20 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-warning-600 dark:text-warning-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Dispute Queue</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{openDisputes.length} pending review</p>
          </div>
        </div>
        <Link
          href="/disputes"
          className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium"
        >
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {mockDisputes.slice(0, 4).map((dispute) => (
          <Link
            key={dispute.id}
            href={`/disputes/${dispute.id}`}
            className="block p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-brand-200 dark:hover:border-brand-800"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Match #{dispute.matchId}</span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(dispute.priority)}`}>
                    {dispute.priority}
                  </span>
                </div>
                <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                  {dispute.reporter} <span className="text-gray-400 dark:text-gray-600">vs</span> {dispute.reported}
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{dispute.reason}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTimeAgo(dispute.createdAt)}
              </span>
              <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                dispute.status === 'open' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400' :
                dispute.status === 'in_review' ? 'bg-warning-100 dark:bg-warning-900/20 text-warning-700 dark:text-warning-400' :
                'bg-success-100 dark:bg-success-900/20 text-success-700 dark:text-success-400'
              }`}>
                {dispute.status.replace('_', ' ')}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {mockDisputes.length === 0 && (
        <div className="text-center py-8">
          <AlertTriangle className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No pending disputes</p>
        </div>
      )}
    </div>
  );
}
