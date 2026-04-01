import React, { useState, useRef } from 'react';
import { X, Copy, Check, ExternalLink, TrendingUp, Users, MousePointerClick, DollarSign, Crown, Mail, Calendar, Clock, Globe, Percent, Target, Award } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { formatCurrency, formatDate } from '@/lib/utils';
import type { Affiliate, AffiliateAnalytics, AffiliateTier, AffiliateStatus } from '@/types';

interface AffiliateDetailsModalProps {
  affiliate: Affiliate;
  analytics: AffiliateAnalytics | null;
  onClose: () => void;
  onUpdateStatus: (affiliateId: string, status: AffiliateStatus) => Promise<boolean>;
  onUpdateTier: (affiliateId: string, tier: AffiliateTier, commissionRate: number) => Promise<boolean>;
  onUpdateLink: (affiliateId: string, customLink: string) => Promise<boolean>;
}

const tierLabels: Record<AffiliateTier, string> = {
  small_creator: 'Small Creator',
  big_creator: 'Big Creator',
  esport_team: 'Esport Team',
};

const tierCommissions: Record<AffiliateTier, number> = {
  small_creator: 15,
  big_creator: 20,
  esport_team: 15,
};

export function AffiliateDetailsModal({
  affiliate,
  analytics,
  onClose,
  onUpdateStatus,
  onUpdateTier,
  onUpdateLink,
}: AffiliateDetailsModalProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'settings'>('overview');
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const handleCopyLink = () => {
    if (affiliate.customLink) {
      navigator.clipboard.writeText(affiliate.customLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getTierColor = (tier: AffiliateTier) => {
    switch (tier) {
      case 'big_creator':
        return 'from-purple-500 to-purple-600';
      case 'esport_team':
        return 'from-orange-500 to-orange-600';
      default:
        return 'from-blue-500 to-blue-600';
    }
  };

  const getTierBadgeColor = (tier: AffiliateTier) => {
    switch (tier) {
      case 'big_creator':
        return 'bg-gradient-to-r from-purple-400 to-purple-600 text-white';
      case 'esport_team':
        return 'bg-gradient-to-r from-orange-400 to-orange-600 text-white';
      default:
        return 'bg-gradient-to-r from-blue-400 to-blue-600 text-white';
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-gray-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Enhanced Header */}
        <div className="sticky top-0 bg-gradient-to-r from-brand-50 to-purple-50 dark:from-gray-900 dark:to-gray-900 p-6 border-b border-gray-200 dark:border-gray-800 z-10 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="relative">
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${getTierColor(affiliate.tier)} flex items-center justify-center shadow-lg`}>
                  {affiliate.avatarUrl ? (
                    <img src={affiliate.avatarUrl} alt={affiliate.username || ''} className="h-16 w-16 rounded-2xl object-cover" />
                  ) : (
                    <span className="text-2xl font-bold text-white">
                      {(affiliate.username || affiliate.affiliateCode).charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                {affiliate.status === 'active' && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success-500 border-2 border-white dark:border-gray-900 rounded-full" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {affiliate.username || affiliate.affiliateCode}
                  </h2>
                  <span
                    className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${
                      affiliate.status === 'active'
                        ? 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400'
                        : affiliate.status === 'suspended'
                        ? 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400'
                        : 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400'
                    }`}
                  >
                    {affiliate.status}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full ${getTierBadgeColor(affiliate.tier)}`}>
                    <Crown className="w-3 h-3" />
                    {tierLabels[affiliate.tier]}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="w-4 h-4" />
                    <span>{affiliate.affiliateCode}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Joined {formatDate(affiliate.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Percent className="w-3 h-3" />
                      <span>{affiliate.commissionRate}% Commission</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl hover:bg-white/50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              aria-label="Close affiliate details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 px-6 border-b border-border-color">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 font-medium transition-colors border-b-2 ${
              activeTab === 'overview'
                ? 'border-brand-500 text-brand-500'
                : 'border-transparent text-text-color-secondary hover:text-text-color'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-3 px-4 font-medium transition-colors border-b-2 ${
              activeTab === 'users'
                ? 'border-brand-500 text-brand-500'
                : 'border-transparent text-text-color-secondary hover:text-text-color'
            }`}
          >
            Referred Users
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-4 font-medium transition-colors border-b-2 ${
              activeTab === 'settings'
                ? 'border-brand-500 text-brand-500'
                : 'border-transparent text-text-color-secondary hover:text-text-color'
            }`}
          >
            Settings
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && analytics && (
            <div className="space-y-6">
              {/* Affiliate Link */}
              <div className="rounded-xl bg-gradient-to-br from-brand-50 to-purple-50 dark:from-brand-500/10 dark:to-purple-500/10 p-4 border border-brand-200 dark:border-brand-500/20">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Affiliate Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={affiliate.customLink || ''}
                    readOnly
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-2 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors flex items-center gap-2 shadow-sm"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <a
                    href={affiliate.customLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Enhanced Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-500/10 dark:to-cyan-500/10 p-4 border border-blue-200 dark:border-blue-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-500/20">
                      <MousePointerClick className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Total Clicks</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytics.totalClicks.toLocaleString()}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {analytics.uniqueClicks.toLocaleString()} unique
                  </p>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-success-50 to-emerald-50 dark:from-success-500/10 dark:to-emerald-500/10 p-4 border border-success-200 dark:border-success-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-success-100 dark:bg-success-500/20">
                      <Users className="w-4 h-4 text-success-600 dark:text-success-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Signups</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytics.totalSignups.toLocaleString()}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {analytics.totalDeposits} deposited
                  </p>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-warning-50 to-orange-50 dark:from-warning-500/10 dark:to-orange-500/10 p-4 border border-warning-200 dark:border-warning-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-warning-100 dark:bg-warning-500/20">
                      <DollarSign className="w-4 h-4 text-warning-600 dark:text-warning-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Commission</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(analytics.totalCommission)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {affiliate.commissionRate}% rate
                  </p>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-500/10 dark:to-pink-500/10 p-4 border border-purple-200 dark:border-purple-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-500/20">
                      <TrendingUp className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Revenue</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(analytics.totalDepositAmount)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Avg: {formatCurrency(analytics.avgDepositAmount)}
                  </p>
                </div>
              </div>

              {/* Enhanced Conversion Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-500/10 dark:to-blue-500/10 p-5 border border-indigo-200 dark:border-indigo-500/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Click → Signup
                    </label>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{analytics.conversionRateSignup.toFixed(1)}%</p>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-500/10 dark:to-green-500/10 p-5 border border-emerald-200 dark:border-emerald-500/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Signup → Deposit
                    </label>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{analytics.conversionRateDeposit.toFixed(1)}%</p>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-500/10 dark:to-yellow-500/10 p-5 border border-amber-200 dark:border-amber-500/20">
                  <div className="flex items-center gap-2 mb-3">
                    <DollarSign className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Revenue Per Click
                    </label>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{formatCurrency(analytics.rpc)}</p>
                </div>
              </div>

              {/* Traffic Sources */}
              <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 p-5 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Traffic Sources</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(analytics.signupsBySource).map(([source, count]) => (
                    count > 0 && (
                      <div key={source} className="text-center p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                        <p className="text-2xl font-bold text-brand-600 dark:text-brand-400">{count}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{source}</p>
                      </div>
                    )
                  ))}
                </div>
              </div>

              {/* Countries */}
              <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 p-5 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Countries</h3>
                </div>
                <div className="space-y-3">
                  {Object.entries(analytics.signupsByCountry)
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 5)
                    .map(([country, count], index) => (
                      <div key={country} className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center text-sm font-bold text-brand-600 dark:text-brand-400">
                            {index + 1}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white">{country}</span>
                        </div>
                        <span className="font-semibold text-brand-600 dark:text-brand-400">{count} signups</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && analytics && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-color">
                Referred Users ({analytics.referredUsers.length})
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border-color">
                      <th className="text-left py-3 px-4 text-sm font-medium text-text-color-secondary">Username</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-text-color-secondary">Country</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-text-color-secondary">Source</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-text-color-secondary">Deposit</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-text-color-secondary">Matches</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-text-color-secondary">Win Rate</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-text-color-secondary">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.referredUsers.map((user, index) => (
                      <tr key={index} className="border-b border-border-color hover:bg-surface-hover">
                        <td className="py-3 px-4 text-text-color font-medium">{user.username}</td>
                        <td className="py-3 px-4 text-text-color-secondary">{user.country || '-'}</td>
                        <td className="py-3 px-4 text-text-color-secondary">{user.trafficSource || '-'}</td>
                        <td className="py-3 px-4 text-text-color">{formatCurrency(user.depositAmount)}</td>
                        <td className="py-3 px-4 text-text-color">{user.matchesPlayed}</td>
                        <td className="py-3 px-4 text-text-color">{user.winrate.toFixed(1)}%</td>
                        <td className="py-3 px-4 text-text-color-secondary">{formatDate(user.signedUpAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 p-5 border border-gray-200 dark:border-gray-700">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Status</label>
                <select
                  value={affiliate.status}
                  onChange={(e) => onUpdateStatus(affiliate.id, e.target.value as AffiliateStatus)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 p-5 border border-gray-200 dark:border-gray-700">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Tier</label>
                <select
                  value={affiliate.tier}
                  onChange={(e) => {
                    const tier = e.target.value as AffiliateTier;
                    onUpdateTier(affiliate.id, tier, tierCommissions[tier]);
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                >
                  <option value="small_creator">Small Creator (15%)</option>
                  <option value="big_creator">Big Creator (20%)</option>
                  <option value="esport_team">Esport Team (15%)</option>
                </select>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 p-5 border border-gray-200 dark:border-gray-700">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Commission Rate</label>
                <input
                  type="number"
                  value={affiliate.commissionRate}
                  readOnly
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white cursor-not-allowed"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Commission rate is automatically set based on tier
                </p>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-800/50 dark:to-slate-800/50 p-5 border border-gray-200 dark:border-gray-700">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Created</label>
                <div className="flex items-center gap-2 text-gray-900 dark:text-white">
                  <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <p>{formatDate(affiliate.createdAt)}</p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">By {affiliate.createdBy}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 flex justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
