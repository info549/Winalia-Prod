"use client";

import React, { useState, useRef } from 'react';
import { X, Info, Gamepad2, Image, Settings } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { DisputeRibbon } from './DisputeRibbon';
import { DisputeActionsPanel } from './DisputeActionsPanel';
import { EvidenceGrid } from '@/components/matches';
import type { Dispute } from '@/types';

interface DisputeDetailModalProps {
  dispute: Dispute;
  onClose: () => void;
  onForceVictory: (playerId: string, playerUsername: string) => void;
  onStatusChange: (status: string) => Promise<void>;
  isSubmitting: boolean;
}

export function DisputeDetailModal({
  dispute,
  onClose,
  onForceVictory,
  onStatusChange,
  isSubmitting,
}: DisputeDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'match' | 'evidence' | 'actions'>('overview');
  const modalRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispute-detail-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-full sm:max-w-4xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 id="dispute-detail-title" className="text-xl font-bold text-gray-900 dark:text-white">
            Dispute Details
          </h2>
          <button
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
            aria-label="Close dispute details"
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
                <Info className="w-4 h-4" />
                Overview
              </button>
              <button
                onClick={() => setActiveTab('match')}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'match'
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Gamepad2 className="w-4 h-4" />
                Match Details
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
                    <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Dispute Overview</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Complete dispute information and resolution details</p>
                  </div>
                </div>
              </div>
              <DisputeRibbon dispute={dispute} />
              
              {/* Status Control */}
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <label className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">
                  Update Status
                </label>
                <select
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-white"
                  value={dispute.status}
                  onChange={(e) => onStatusChange(e.target.value)}
                  disabled={isSubmitting}
                >
                  <option value="open">Open</option>
                  <option value="under_review">Under Review</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          )}

          {/* Match Details Tab */}
          {activeTab === 'match' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-gray-900">
                    <Gamepad2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Match Details</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Information about the disputed match</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Match Information</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Match ID</p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white">#{dispute.match.id.slice(0, 8)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Mode</p>
                    <p className="font-medium text-gray-900 dark:text-white">{dispute.match.mode}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Wager</p>
                    <p className="font-medium text-brand-600 dark:text-brand-400">{dispute.match.wagerAmount} W</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                    <p className="font-medium text-gray-900 dark:text-white">{dispute.match.status}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Players</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                    <p className="font-medium text-gray-900 dark:text-white">{dispute.match.player1Username}</p>
                    {dispute.match.player1Elo && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">ELO: {dispute.match.player1Elo}</p>
                    )}
                  </div>
                  {dispute.match.player2Username && (
                    <div className="p-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                      <p className="font-medium text-gray-900 dark:text-white">{dispute.match.player2Username}</p>
                      {dispute.match.player2Elo && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">ELO: {dispute.match.player2Elo}</p>
                      )}
                    </div>
                  )}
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
                    <h3 className="font-semibold text-gray-900 dark:text-white">Dispute Evidence</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Screenshots and videos submitted by players</p>
                  </div>
                </div>
              </div>
              {dispute.evidence && dispute.evidence.length > 0 ? (
                <EvidenceGrid
                  evidenceUrls={dispute.evidence.map(e => e.url)}
                  title=""
                />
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
                    <p className="text-sm text-gray-600 dark:text-gray-400">Force outcomes and manage dispute status</p>
                  </div>
                </div>
              </div>
              <DisputeActionsPanel
                dispute={dispute}
                onForceVictory={onForceVictory}
                isSubmitting={isSubmitting}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
