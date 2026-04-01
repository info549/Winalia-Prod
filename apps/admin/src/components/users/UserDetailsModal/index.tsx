"use client";

import React, { useState, useRef } from 'react';
import { X, Ban, Edit, Plus, Minus, Crown, Wallet, ShoppingBag, Gift, ShieldCheck, Gamepad2, Activity, FileText, Mail, MapPin, Monitor, TrendingUp, Award, Calendar, Clock } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { VisuallyHidden } from '@/components/VisuallyHidden';
import { getStatusColor, formatDateTime } from '@/lib/utils';
import { DepositsTab } from './DepositsTab';
import { PurchasesTab } from './PurchasesTab';
import { TipsTab } from './TipsTab';
import { MatchesTab } from './MatchesTab';
import { ActivityTimeline } from './ActivityTimeline';
import { AdminNotes } from './AdminNotes';
import { GridWrapper } from '@/components/common/GridWrapper';
import type { User, UserHistory } from '@/types';

type HistoryTab = 'deposits' | 'purchases' | 'tips' | 'kyc' | 'matches' | 'activity' | 'notes';

interface UserDetailsModalProps {
  user: User;
  userHistory: UserHistory | null;
  onClose: () => void;
  onEdit: () => void;
  onAddWCoins: () => void;
  onRemoveWCoins: () => void;
  onBan: () => void;
  onUnban: () => void;
  onGrantPremium: () => void;
  onRemovePremium: () => void;
}

export function UserDetailsModal({
  user,
  userHistory,
  onClose,
  onEdit,
  onAddWCoins,
  onRemoveWCoins,
  onBan,
  onUnban,
  onGrantPremium,
  onRemovePremium,
}: UserDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<HistoryTab>('deposits');
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const tabs = [
    { id: 'activity' as HistoryTab, label: 'Activity', icon: Activity },
    { id: 'deposits' as HistoryTab, label: 'Deposits', icon: Wallet },
    { id: 'purchases' as HistoryTab, label: 'Purchases', icon: ShoppingBag },
    { id: 'tips' as HistoryTab, label: 'Tips', icon: Gift },
    { id: 'kyc' as HistoryTab, label: 'KYC', icon: ShieldCheck },
    { id: 'matches' as HistoryTab, label: 'Matches', icon: Gamepad2 },
    { id: 'notes' as HistoryTab, label: 'Admin Notes', icon: FileText },
  ];

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-detail-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-4xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-gray-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Enhanced Header */}
        <div className="sticky top-0 bg-gradient-to-r from-brand-50 to-purple-50 dark:from-gray-900 dark:to-gray-900 p-6 border-b border-gray-200 dark:border-gray-800 z-10 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4 flex-1">
              <div className="relative">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-white">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                {user.status === 'active' && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success-500 border-2 border-white dark:border-gray-900 rounded-full" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 id="user-detail-title" className="text-2xl font-bold text-gray-900 dark:text-white">
                    {user.username}
                  </h2>
                  <span
                    className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${
                      user.status === 'active'
                        ? 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400'
                        : user.status === 'banned'
                        ? 'bg-error-100 text-error-700 dark:bg-error-500/20 dark:text-error-400'
                        : 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400'
                    }`}
                  >
                    {user.status}
                  </span>
                  {user.premiumTier !== 'none' && (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full ${
                        user.premiumTier === 'premium'
                          ? 'bg-gradient-to-r from-warning-400 to-warning-600 text-white'
                          : 'bg-gradient-to-r from-brand-400 to-brand-600 text-white'
                      }`}
                    >
                      <Crown className="w-3 h-3" />
                      {user.premiumTier.toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="w-4 h-4" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                    </div>
                    {user.lastLoginAt && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Last active {new Date(user.lastLoginAt).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl hover:bg-white/50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              aria-label="Close user details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-gradient-to-br from-success-50 to-emerald-50 dark:from-success-500/10 dark:to-emerald-500/10 p-4 border border-success-200 dark:border-success-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-success-500/20 flex items-center justify-center">
                  <Wallet className="w-4 h-4 text-success-600 dark:text-success-400" />
                </div>
                <p className="text-xs font-medium text-success-600 dark:text-success-400">Balance</p>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.balance.toFixed(2)}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">W-Coins</p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 p-4 border border-blue-200 dark:border-blue-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">KYC Status</p>
              </div>
              <span className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.kycStatus)}`}>
                <VisuallyHidden>KYC Status: </VisuallyHidden>
                {user.kycStatus.replace('_', ' ')}
              </span>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-500/10 dark:to-pink-500/10 p-4 border border-purple-200 dark:border-purple-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <p className="text-xs font-medium text-purple-600 dark:text-purple-400">Region</p>
              </div>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{user.region || '-'}</p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-500/10 dark:to-amber-500/10 p-4 border border-orange-200 dark:border-orange-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                  <Monitor className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                </div>
                <p className="text-xs font-medium text-orange-600 dark:text-orange-400">Platform</p>
              </div>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{user.platform || '-'}</p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-500/10 dark:to-blue-500/10 p-4 border border-indigo-200 dark:border-indigo-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <Award className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">ELO Rating</p>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.elo || '-'}</p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-500/10 dark:to-teal-500/10 p-4 border border-emerald-200 dark:border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <Gamepad2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Matches</p>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.totalMatches}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{user.winRate}% Win Rate</p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-cyan-500/10 dark:to-sky-500/10 p-4 border border-cyan-200 dark:border-cyan-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                </div>
                <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400">Deposits</p>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{user.totalDeposits.toFixed(0)}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">W-Coins</p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-500/10 dark:to-slate-500/10 p-4 border border-gray-200 dark:border-gray-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gray-500/20 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </div>
                <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Epic ID</p>
              </div>
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.epicId}</p>
            </div>
          </div>

          {/* Ban Status */}
          {user.banInfo?.isBanned && (
            <div className="rounded-xl border border-error-200 bg-error-50 p-4 dark:border-error-700 dark:bg-error-900/20">
              <div className="flex items-start gap-3">
                <Ban className="w-5 h-5 text-error-600 dark:text-error-400 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-error-800 dark:text-error-300">User is Banned</h4>
                  <div className="mt-2 space-y-1 text-sm text-error-700 dark:text-error-400">
                    <p>
                      <strong>Duration:</strong>{' '}
                      {user.banInfo.duration === 'lifetime' ? 'Permanent' : user.banInfo.duration}
                    </p>
                    <p>
                      <strong>Reason:</strong> {user.banInfo.reason}
                    </p>
                    <p>
                      <strong>Banned by:</strong> {user.banInfo.bannedBy}
                    </p>
                    <p>
                      <strong>Banned at:</strong> {formatDateTime(user.banInfo.bannedAt!)}
                    </p>
                    {user.banInfo.expiresAt && user.banInfo.duration !== 'lifetime' && (
                      <p>
                        <strong>Expires at:</strong> {formatDateTime(user.banInfo.expiresAt)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Action Buttons */}
          <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 p-4 border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              <button
                onClick={onEdit}
                className="flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 transition-all hover:scale-105 shadow-sm"
              >
                <Edit className="w-4 h-4" /> Edit
              </button>
              <button
                onClick={onAddWCoins}
                className="flex items-center justify-center gap-2 rounded-xl bg-success-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-success-600 transition-all hover:scale-105 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Add Coins
              </button>
              <button
                onClick={onRemoveWCoins}
                className="flex items-center justify-center gap-2 rounded-xl bg-error-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-error-600 transition-all hover:scale-105 shadow-sm"
              >
                <Minus className="w-4 h-4" /> Remove
              </button>
              {user.banInfo?.isBanned ? (
                <button
                  onClick={onUnban}
                  className="flex items-center justify-center gap-2 rounded-xl bg-success-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-success-600 transition-all hover:scale-105 shadow-sm"
                >
                  <Ban className="w-4 h-4" /> Unban
                </button>
              ) : (
                <button
                  onClick={onBan}
                  className="flex items-center justify-center gap-2 rounded-xl border-2 border-error-500 px-4 py-2.5 text-sm font-medium text-error-500 hover:bg-error-50 dark:hover:bg-error-900/20 transition-all hover:scale-105"
                >
                  <Ban className="w-4 h-4" /> Ban
                </button>
              )}
              {user.premiumTier === 'none' ? (
                <button
                  onClick={onGrantPremium}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-warning-500 to-orange-500 px-4 py-2.5 text-sm font-medium text-white hover:from-warning-600 hover:to-orange-600 transition-all hover:scale-105 shadow-sm"
                >
                  <Crown className="w-4 h-4" /> Premium
                </button>
              ) : (
                <button
                  onClick={onRemovePremium}
                  className="flex items-center justify-center gap-2 rounded-xl border-2 border-warning-500 px-4 py-2.5 text-sm font-medium text-warning-500 hover:bg-warning-50 dark:hover:bg-warning-900/20 transition-all hover:scale-105"
                >
                  <Crown className="w-4 h-4" /> Remove
                </button>
              )}
            </div>
          </div>

          {/* Enhanced History Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-800">
            <div className="flex gap-2 overflow-x-auto pb-px">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap rounded-t-xl transition-all ${
                    activeTab === tab.id
                      ? 'bg-brand-500 text-white shadow-lg scale-105'
                      : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" /> {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="min-h-[200px] rounded-xl bg-gray-50 dark:bg-gray-800/30 p-4 border border-gray-200 dark:border-gray-700">
            {activeTab === 'activity' && <ActivityTimeline userId={user.id} />}
            {activeTab === 'deposits' && (
              <DepositsTab deposits={userHistory?.deposits || []} onAddWCoins={onAddWCoins} />
            )}
            {activeTab === 'purchases' && <PurchasesTab purchases={userHistory?.purchases || []} />}
            {activeTab === 'tips' && <TipsTab tips={userHistory?.tips || []} />}
            {activeTab === 'kyc' && (
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900 dark:text-white">KYC Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                    <span
                      className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(
                        user.kycStatus
                      )}`}
                    >
                      {user.kycStatus.replace('_', ' ')}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Country</p>
                    <p className="text-gray-900 dark:text-white">{user.country || 'N/A'}</p>
                  </div>
                </div>
                {user.kycStatus === 'approved' && (
                  <p className="text-sm text-success-600 dark:text-success-400">
                    User has completed KYC verification.
                  </p>
                )}
                {user.kycStatus === 'pending' && (
                  <p className="text-sm text-warning-600 dark:text-warning-400">
                    KYC submission is pending review.
                  </p>
                )}
                {user.kycStatus === 'not_submitted' && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">User has not submitted KYC documents.</p>
                )}
              </div>
            )}
            {activeTab === 'matches' && <MatchesTab matches={userHistory?.matches || []} />}
            {activeTab === 'notes' && <AdminNotes userId={user.id} />}
          </div>
        </div>
      </div>
    </div>
  );
}