'use client';

import React, { useState } from 'react';
import { Users, Crown, DollarSign, TrendingUp, Award, Target } from 'lucide-react';
import { useSeasons } from '@/hooks/battlePass/useSeasons';
import { useAnalytics } from '@/hooks/battlePass/useAnalytics';

export function AnalyticsDashboard() {
  const { seasons } = useSeasons();
  const activeSeason = seasons.find(s => s.status === 'active') || seasons[0];
  const [selectedSeasonId, setSelectedSeasonId] = useState(activeSeason?.id || '');
  
  const { analytics, isLoading } = useAnalytics(selectedSeasonId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 rounded-xl bg-surface-alt animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="rounded-xl border border-border-color bg-surface p-8 text-center">
        <p className="text-text-color-secondary">No analytics data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Season Selector */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-color">Analytics Overview</h3>
        <select
          value={selectedSeasonId}
          onChange={(e) => setSelectedSeasonId(e.target.value)}
          className="px-4 py-2 rounded-lg border border-border-color bg-surface text-sm text-text-color focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors"
        >
          {seasons.map((season) => (
            <option key={season.id} value={season.id}>
              {season.name}
            </option>
          ))}
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border-color bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/10 dark:to-gray-900 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-text-color-secondary">Total Users</p>
              <p className="text-2xl font-bold text-text-color">{analytics.totalUsers.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-color-secondary">Active (7d):</span>
            <span className="font-semibold text-text-color">{analytics.activeUsers7d}</span>
          </div>
        </div>

        <div className="rounded-xl border border-border-color bg-gradient-to-br from-purple-50 to-white dark:from-purple-900/10 dark:to-gray-900 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Crown className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-text-color-secondary">Premium Users</p>
              <p className="text-2xl font-bold text-text-color">{analytics.premiumUsers.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-color-secondary">Conversion:</span>
            <span className="font-semibold text-success-600">{(analytics.conversionRate * 100).toFixed(1)}%</span>
          </div>
        </div>

        <div className="rounded-xl border border-border-color bg-gradient-to-br from-green-50 to-white dark:from-green-900/10 dark:to-gray-900 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-text-color-secondary">Total Revenue</p>
              <p className="text-2xl font-bold text-text-color">${analytics.totalRevenue.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-color-secondary">Per User:</span>
            <span className="font-semibold text-text-color">${(analytics.totalRevenue / analytics.totalUsers).toFixed(2)}</span>
          </div>
        </div>

        <div className="rounded-xl border border-border-color bg-gradient-to-br from-orange-50 to-white dark:from-orange-900/10 dark:to-gray-900 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-text-color-secondary">Avg Completion</p>
              <p className="text-2xl font-bold text-text-color">{(analytics.averageCompletion * 100).toFixed(0)}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-color-secondary">Avg Tier:</span>
            <span className="font-semibold text-text-color">{analytics.averageTier.toFixed(1)}</span>
          </div>
        </div>

        <div className="rounded-xl border border-border-color bg-gradient-to-br from-pink-50 to-white dark:from-pink-900/10 dark:to-gray-900 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center">
              <Award className="w-6 h-6 text-pink-500" />
            </div>
            <div>
              <p className="text-sm text-text-color-secondary">Free Users</p>
              <p className="text-2xl font-bold text-text-color">{analytics.freeUsers.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-color-secondary">Percentage:</span>
            <span className="font-semibold text-text-color">{((analytics.freeUsers / analytics.totalUsers) * 100).toFixed(1)}%</span>
          </div>
        </div>

        <div className="rounded-xl border border-border-color bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-900/10 dark:to-gray-900 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-indigo-500" />
            </div>
            <div>
              <p className="text-sm text-text-color-secondary">Active (30d)</p>
              <p className="text-2xl font-bold text-text-color">{analytics.activeUsers30d.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-text-color-secondary">Retention:</span>
            <span className="font-semibold text-text-color">{((analytics.activeUsers30d / analytics.totalUsers) * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Daily Engagement Chart */}
      <div className="rounded-xl border border-border-color bg-surface p-6">
        <h4 className="text-sm font-semibold text-text-color mb-4">Daily Engagement (Last 30 Days)</h4>
        <div className="h-64 flex items-end gap-1">
          {analytics.dailyEngagement.map((day, idx) => {
            const maxUsers = Math.max(...analytics.dailyEngagement.map(d => d.activeUsers));
            const height = (day.activeUsers / maxUsers) * 100;
            
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                <div className="relative w-full">
                  <div
                    className="w-full bg-gradient-to-t from-purple-500 to-pink-500 rounded-t transition-all hover:opacity-80 cursor-pointer"
                    style={{ height: `${height * 2}px` }}
                    title={`${day.activeUsers} active users on ${day.date}`}
                  />
                </div>
                {idx % 5 === 0 && (
                  <span className="text-[10px] text-text-color-muted">
                    {new Date(day.date).getDate()}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier Distribution */}
      <div className="rounded-xl border border-border-color bg-surface p-6">
        <h4 className="text-sm font-semibold text-text-color mb-4">Tier Distribution</h4>
        <div className="space-y-3">
          {Object.entries(analytics.tierDistribution).slice(0, 10).map(([tier, count]) => {
            const percentage = (count / analytics.totalUsers) * 100;
            
            return (
              <div key={tier} className="flex items-center gap-3">
                <div className="w-16 text-sm font-medium text-text-color">Tier {tier}</div>
                <div className="flex-1 h-8 bg-surface-alt rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-end px-3"
                    style={{ width: `${percentage}%` }}
                  >
                    {percentage > 10 && (
                      <span className="text-xs font-semibold text-white">{count}</span>
                    )}
                  </div>
                </div>
                <div className="w-16 text-right text-sm text-text-color-secondary">
                  {percentage.toFixed(1)}%
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reward Claim Rates */}
      <div className="rounded-xl border border-border-color bg-surface p-6">
        <h4 className="text-sm font-semibold text-text-color mb-4">Reward Claim Rates by Tier</h4>
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {Object.entries(analytics.rewardClaimRate).slice(0, 25).map(([tier, rate]) => (
            <div
              key={tier}
              className="aspect-square rounded-lg flex flex-col items-center justify-center text-center p-2"
              style={{
                backgroundColor: `rgba(139, 92, 246, ${rate * 0.8})`,
              }}
            >
              <span className="text-xs font-bold text-white">{tier}</span>
              <span className="text-[10px] text-white/80">{(rate * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
