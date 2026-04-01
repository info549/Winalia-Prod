'use client';

import React, { useState } from 'react';
import { Search, Crown, TrendingUp, Calendar, Eye, Plus, Minus } from 'lucide-react';
import { useSeasons } from '@/hooks/battlePass/useSeasons';
import { useUserProgress } from '@/hooks/battlePass/useUserProgress';
import { useUserProgressActions } from '@/hooks/battlePass/useUserProgressActions';
import { UserProgressModal } from './UserProgressModal';
import { useToast } from '@/lib/toast';
import type { UserBattlePassProgress } from '@/types/battlePass';

export function UserProgressTable() {
  const { seasons } = useSeasons();
  const activeSeason = seasons.find(s => s.status === 'active') || seasons[0];
  const [selectedSeasonId, setSelectedSeasonId] = useState(activeSeason?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserBattlePassProgress | null>(null);
  
  const { users, isLoading, refetch } = useUserProgress(selectedSeasonId, searchQuery);
  const { grantPremium, revokePremium, isGranting, isRevoking } = useUserProgressActions(selectedSeasonId);
  const { addToast } = useToast();

  const handleGrantPremium = (user: UserBattlePassProgress) => {
    grantPremium({ userId: user.userId }, {
      onSuccess: () => {
        addToast({ type: 'success', title: 'Premium Granted', message: `${user.userName} now has premium access` });
        refetch();
      },
      onError: (error: any) => {
        addToast({ type: 'error', title: 'Failed', message: error.message });
      },
    });
  };

  const handleRevokePremium = (user: UserBattlePassProgress) => {
    revokePremium({ userId: user.userId }, {
      onSuccess: () => {
        addToast({ type: 'success', title: 'Premium Revoked', message: `${user.userName} premium access revoked` });
        refetch();
      },
      onError: (error: any) => {
        addToast({ type: 'error', title: 'Failed', message: error.message });
      },
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getProgressPercentage = (user: UserBattlePassProgress) => {
    const season = seasons.find(s => s.id === selectedSeasonId);
    if (!season) return 0;
    return Math.round((user.currentTier / season.maxTier) * 100);
  };

  return (
    <>
      <div className="space-y-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-color-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by username, email, or user ID..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-color bg-surface text-sm text-text-color placeholder:text-text-color-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
              />
            </div>
          </div>
          <select
            value={selectedSeasonId}
            onChange={(e) => setSelectedSeasonId(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-border-color bg-surface text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
          >
            {seasons.map((season) => (
              <option key={season.id} value={season.id}>
                {season.name}
              </option>
            ))}
          </select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              <p className="text-xs text-text-color-muted">Total Users</p>
            </div>
            <p className="text-2xl font-bold text-text-color">{users.length}</p>
          </div>
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <Crown className="w-4 h-4 text-purple-500" />
              <p className="text-xs text-text-color-muted">Premium</p>
            </div>
            <p className="text-2xl font-bold text-text-color">
              {users.filter(u => u.isPremium).length}
            </p>
          </div>
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <p className="text-xs text-text-color-muted">Avg Tier</p>
            </div>
            <p className="text-2xl font-bold text-text-color">
              {users.length > 0 ? Math.round(users.reduce((acc, u) => acc + u.currentTier, 0) / users.length) : 0}
            </p>
          </div>
          <div className="rounded-xl border border-border-color bg-surface p-4">
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-orange-500" />
              <p className="text-xs text-text-color-muted">Active (7d)</p>
            </div>
            <p className="text-2xl font-bold text-text-color">
              {users.filter(u => {
                const daysSinceActivity = (Date.now() - new Date(u.lastActivityDate).getTime()) / (1000 * 60 * 60 * 24);
                return daysSinceActivity <= 7;
              }).length}
            </p>
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 rounded-lg bg-surface-alt animate-pulse" />
            ))}
          </div>
        ) : users.length === 0 ? (
          <div className="rounded-xl border border-border-color bg-surface p-12 text-center">
            <p className="text-text-color-secondary">No users found</p>
          </div>
        ) : (
          <div className="rounded-xl border border-border-color bg-surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-surface-alt border-b border-border-color">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-color-secondary uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-color-secondary uppercase tracking-wider">
                      Tier
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-color-secondary uppercase tracking-wider">
                      Progress
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-color-secondary uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-text-color-secondary uppercase tracking-wider">
                      Last Active
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-text-color-secondary uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color">
                  {users.slice(0, 50).map((user) => (
                    <tr key={user.id} className="hover:bg-surface-alt transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-text-color">{user.userName}</p>
                          <p className="text-xs text-text-color-muted">{user.userEmail}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                            {user.currentTier}
                          </div>
                          <span className="text-sm text-text-color">{user.currentXp} XP</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-surface-alt rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                              style={{ width: `${getProgressPercentage(user)}%` }}
                            />
                          </div>
                          <span className="text-xs text-text-color-muted w-10 text-right">
                            {getProgressPercentage(user)}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {user.isPremium ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium">
                            <Crown className="w-3 h-3" />
                            Premium
                          </span>
                        ) : (
                          <span className="inline-flex px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium">
                            Free
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-text-color-secondary">
                          {formatDate(user.lastActivityDate)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="p-1.5 rounded hover:bg-surface-hover transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-text-color-secondary" />
                          </button>
                          {user.isPremium ? (
                            <button
                              onClick={() => handleRevokePremium(user)}
                              disabled={isRevoking}
                              className="p-1.5 rounded hover:bg-error-600/10 text-error-600 transition-colors disabled:opacity-50"
                              title="Revoke Premium"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleGrantPremium(user)}
                              disabled={isGranting}
                              className="p-1.5 rounded hover:bg-success-600/10 text-success-600 transition-colors disabled:opacity-50"
                              title="Grant Premium"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {users.length > 50 && (
              <div className="px-4 py-3 bg-surface-alt border-t border-border-color text-center">
                <p className="text-sm text-text-color-secondary">
                  Showing 50 of {users.length} users
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* User Progress Modal */}
      {selectedUser && (
        <UserProgressModal
          user={selectedUser}
          seasonId={selectedSeasonId}
          onClose={() => setSelectedUser(null)}
          onSuccess={() => {
            setSelectedUser(null);
            refetch();
          }}
        />
      )}
    </>
  );
}
