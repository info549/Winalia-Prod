import React from 'react';
import { GridWrapper } from '@/components/common/GridWrapper';
import { TrendingUp, Award, DollarSign, Activity, Crown, ShoppingBag } from 'lucide-react';

interface MatchProfit {
  matchId: string;
  player1: string;
  player2: string;
  wager: number;
  commission: number;
  createdAt: string;
}

interface PremiumProfit {
  subscriptionId: string;
  username: string;
  tier: string;
  amount: number;
  createdAt: string;
}

interface OverviewSectionProps {
  matchProfits: MatchProfit[];
  premiumProfits: PremiumProfit[];
}

export function OverviewSection({ matchProfits, premiumProfits }: OverviewSectionProps) {
  // Calculate quick stats
  const avgMatchProfit = matchProfits.length > 0 
    ? matchProfits.reduce((sum, p) => sum + p.commission, 0) / matchProfits.length 
    : 0;
  
  const avgPremiumProfit = premiumProfits.length > 0
    ? premiumProfits.reduce((sum, p) => sum + p.amount, 0) / premiumProfits.length
    : 0;

  const totalTransactions = matchProfits.length + premiumProfits.length;
  
  const topMatches = [...matchProfits]
    .sort((a, b) => b.commission - a.commission)
    .slice(0, 5);

  const topPremium = [...premiumProfits]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Quick Stats Grid */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Stats</h3>
        <GridWrapper preset="stats">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-500/20 group-hover:scale-110 transition-transform">
                    <Activity className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Transactions</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{totalTransactions}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-100 dark:bg-success-500/20 group-hover:scale-110 transition-transform">
                    <TrendingUp className="h-5 w-5 text-success-600 dark:text-success-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Match Profit</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{avgMatchProfit.toFixed(2)} W</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning-100 dark:bg-warning-500/20 group-hover:scale-110 transition-transform">
                    <Crown className="h-5 w-5 text-warning-600 dark:text-warning-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Premium Value</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{avgPremiumProfit.toFixed(2)} W</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-500/20 group-hover:scale-110 transition-transform">
                    <DollarSign className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Match Count</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{matchProfits.length}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GridWrapper>
      </div>

      {/* Top Performers */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-warning-500" />
          Top Performers
        </h3>
        <GridWrapper preset="halves" gap="lg">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-500" />
              Top 5 Matches by Commission
            </h4>
            <div className="space-y-3">
              {topMatches.map((p, index) => (
                <div
                  key={p.matchId}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-brand-600 dark:text-brand-400">#{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {p.player1} vs {p.player2}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Wager: {p.wager.toFixed(2)} W</p>
                  </div>
                  <span className="font-bold text-success-600 dark:text-success-400 text-sm">+{p.commission.toFixed(2)} W</span>
                </div>
              ))}
              {topMatches.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No match data available</p>
              )}
            </div>
          </div>
          
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Crown className="w-4 h-4 text-warning-500" />
              Top 5 Premium Subscriptions
            </h4>
            <div className="space-y-3">
              {topPremium.map((p, index) => (
                <div
                  key={p.subscriptionId}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-warning-100 dark:bg-warning-500/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-warning-600 dark:text-warning-400">#{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{p.username}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{p.tier} tier</p>
                  </div>
                  <span className="font-bold text-success-600 dark:text-success-400 text-sm">+{p.amount.toFixed(2)} W</span>
                </div>
              ))}
              {topPremium.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No premium data available</p>
              )}
            </div>
          </div>
        </GridWrapper>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
        <GridWrapper preset="halves" gap="lg">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Latest Match Profits</h4>
            <div className="space-y-2">
              {matchProfits.slice(0, 5).map((p) => (
                <div
                  key={p.matchId}
                  className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {p.player1} vs {p.player2}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Wager: {p.wager.toFixed(2)} W</p>
                  </div>
                  <span className="font-medium text-success-600 dark:text-success-400 ml-2">+{p.commission.toFixed(2)} W</span>
                </div>
              ))}
              {matchProfits.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No recent matches</p>
              )}
            </div>
          </div>
          
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Latest Premium Subscriptions</h4>
            <div className="space-y-2">
              {premiumProfits.slice(0, 5).map((p) => (
                <div
                  key={p.subscriptionId}
                  className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{p.username}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{p.tier} subscription</p>
                  </div>
                  <span className="font-medium text-success-600 dark:text-success-400 ml-2">+{p.amount.toFixed(2)} W</span>
                </div>
              ))}
              {premiumProfits.length === 0 && (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No recent subscriptions</p>
              )}
            </div>
          </div>
        </GridWrapper>
      </div>
    </div>
  );
}
