"use client";

import React, { useState, useRef } from 'react';
import { X, Trophy, XCircle, RotateCcw, DollarSign, Award, Gamepad2, Wallet, Image, Settings } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import { EvidenceGrid } from './EvidenceGrid';
import type { Match } from '@/types';

const modeLabels: Record<string, string> = {
  box_fight: "Box Fight",
  zone_wars: "Zone Wars",
  realistic: "Realistic",
  build: "Build Fight",
};

const COMMISSION_RATE = 0.05;

interface MatchDetailModalProps {
  match: Match;
  onClose: () => void;
  onForceVictory: (playerId: string, playerUsername: string) => void;
  onCancelMatch: () => void;
  onResetResult: () => void;
  isSubmitting: boolean;
}

export function MatchDetailModal({
  match,
  onClose,
  onForceVictory,
  onCancelMatch,
  onResetResult,
  isSubmitting,
}: MatchDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'financial' | 'evidence' | 'actions'>('overview');
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const calculateProfit = (wager: number) => wager * COMMISSION_RATE;
  const calculateWinnerPayout = (wager: number) => (wager * 2) - calculateProfit(wager * 2);

  const totalWager = match.wagerAmount * 2;
  const profit = calculateProfit(totalWager);
  const winnerPayout = calculateWinnerPayout(match.wagerAmount);
  const player2Id = match.player2Id;
  const player2Username = match.player2Username;

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-detail-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-3xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="match-detail-title" className="text-xl font-bold text-gray-900 dark:text-white">
            Match Details
          </h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close match details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-800">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Gamepad2 className="w-4 h-4" />
                Overview
              </button>
              <button
                onClick={() => setActiveTab('financial')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'financial'
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Wallet className="w-4 h-4" />
                Financial
              </button>
              <button
                onClick={() => setActiveTab('evidence')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'evidence'
                    ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Image className="w-4 h-4" />
                Evidence
              </button>
              <button
                onClick={() => setActiveTab('actions')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'actions'
                    ? 'border-error-500 text-error-600 dark:text-error-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Settings className="w-4 h-4" />
                Admin Actions
              </button>
            </div>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <Gamepad2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Match Overview</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Complete match details and player information</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
            <h3 className="font-medium text-gray-900 dark:text-white mb-3">Match Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Match ID</p>
                <p className="font-mono text-sm text-gray-900 dark:text-white">#{match.id.slice(0, 8)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Mode</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {modeLabels[match.mode] || match.mode}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Wager</p>
                <p className="font-medium text-brand-600 dark:text-brand-400">{match.wagerAmount} W</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                    match.status
                  )}`}
                >
                  {match.status.replace('_', ' ')}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Created</p>
                <p className="text-sm text-gray-900 dark:text-white">{formatDateTime(match.createdAt)}</p>
              </div>
              {match.completedAt && (
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Completed</p>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {formatDateTime(match.completedAt)}
                  </p>
                </div>
              )}
            </div>
          </div>

              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
            <h3 className="font-medium text-gray-900 dark:text-white mb-3">Players</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900 dark:text-white">{match.player1Username}</p>
                  {match.winnerId === match.player1Id && (
                    <Trophy className="w-4 h-4 text-warning-500" />
                  )}
                </div>
                {match.player1Elo && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">ELO: {match.player1Elo}</p>
                )}
              </div>
              {match.player2Username && (
                <div className="p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-gray-900 dark:text-white">{match.player2Username}</p>
                    {match.winnerId === match.player2Id && (
                      <Trophy className="w-4 h-4 text-warning-500" />
                    )}
                  </div>
                  {match.player2Elo && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">ELO: {match.player2Elo}</p>
                  )}
                </div>
              )}
            </div>
          </div>
            </div>
          )}

          {/* Financial Tab */}
          {activeTab === 'financial' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <Wallet className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Financial Breakdown</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Wager pool, commission, and payout details</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
            <h3 className="font-medium text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <DollarSign className="w-4 h-4" /> Financial Breakdown
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Total Wager Pool</span>
                <span className="font-medium text-gray-900 dark:text-white">{totalWager} W</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Platform Commission (5%)</span>
                <span className="font-medium text-brand-600 dark:text-brand-400">{profit.toFixed(2)} W</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-gray-200 dark:border-gray-700">
                <span className="font-medium text-gray-900 dark:text-white">Winner Payout</span>
                <span className="font-bold text-success-600 dark:text-success-400">
                  {winnerPayout.toFixed(2)} W
                </span>
              </div>
            </div>
          </div>
            </div>
          )}

          {/* Evidence Tab */}
          {activeTab === 'evidence' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-4 border border-orange-200 dark:border-orange-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <Image className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Match Evidence</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Screenshots and videos submitted by players</p>
                  </div>
                </div>
              </div>
              {match.evidenceUrls && match.evidenceUrls.length > 0 ? (
                <EvidenceGrid evidenceUrls={match.evidenceUrls} title="" />
              ) : (
                <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-8 text-center">
                  <Image className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-600 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">No evidence submitted yet</p>
                </div>
              )}
            </div>
          )}

          {/* Admin Actions Tab */}
          {activeTab === 'actions' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-error-50 to-error-100 dark:from-error-900/20 dark:to-error-800/20 p-4 border border-error-200 dark:border-error-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <Settings className="w-5 h-5 text-error-600 dark:text-error-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Admin Actions</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Force outcomes and manage match status</p>
                  </div>
                </div>
              </div>
              {match.status !== 'completed' && match.status !== 'cancelled' ? (
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900 dark:text-white">Admin Actions</h3>
              
              {player2Id && player2Username && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => onForceVictory(match.player1Id, match.player1Username)}
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-2 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Trophy className="w-4 h-4" />
                    Force Victory: {match.player1Username}
                  </button>
                  <button
                    onClick={() => onForceVictory(player2Id, player2Username)}
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-2 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Award className="w-4 h-4" />
                    Force Victory: {player2Username}
                  </button>
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={onCancelMatch}
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 rounded-lg bg-error-500 px-4 py-2 text-sm font-medium text-white hover:bg-error-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel Match
                </button>
                {match.winnerId && (
                  <button
                    onClick={onResetResult}
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 rounded-lg bg-warning-500 px-4 py-2 text-sm font-medium text-white hover:bg-warning-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset Result
                  </button>
                )}
              </div>
            </div>
              ) : (
                <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-8 text-center">
                  <Settings className="w-12 h-12 mx-auto text-gray-400 dark:text-gray-600 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">No actions available for {match.status} matches</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
