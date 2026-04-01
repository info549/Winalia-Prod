'use client';

import React, { useState } from 'react';
import { Trophy, Users, BarChart3, FileText, Copy, Upload } from 'lucide-react';
import { SeasonList } from '@/components/battlePass/seasons/SeasonList';
import { UserProgressTable } from '@/components/battlePass/users/UserProgressTable';
import { AnalyticsDashboard } from '@/components/battlePass/analytics/AnalyticsDashboard';
import { SeasonTemplates } from '@/components/battlePass/templates/SeasonTemplates';
import { AuditLog } from '@/components/battlePass/audit/AuditLog';
import { BulkRewardActions } from '@/components/battlePass/bulk/BulkRewardActions';

type TabType = 'seasons' | 'users' | 'analytics' | 'templates' | 'audit' | 'bulk';

export default function BattlePassPage() {
  const [activeTab, setActiveTab] = useState<TabType>('seasons');

  const tabs = [
    { id: 'seasons' as TabType, label: 'Seasons', icon: Trophy },
    { id: 'users' as TabType, label: 'User Progress', icon: Users },
    { id: 'analytics' as TabType, label: 'Analytics', icon: BarChart3 },
    { id: 'templates' as TabType, label: 'Templates', icon: Copy },
    { id: 'bulk' as TabType, label: 'Bulk Operations', icon: Upload },
    { id: 'audit' as TabType, label: 'Audit Log', icon: FileText },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-color">Battle Pass Management</h1>
        <p className="text-sm text-text-color-secondary mt-1">
          Manage battle pass seasons, rewards, user progress, and analytics
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-border-color">
        <nav className="flex gap-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-text-color-secondary hover:text-text-color hover:border-border-color'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'seasons' && <SeasonList />}
        {activeTab === 'users' && <UserProgressTable />}
        {activeTab === 'analytics' && <AnalyticsDashboard />}
        {activeTab === 'templates' && <SeasonTemplates />}
        {activeTab === 'bulk' && <BulkRewardActions seasonId="season-1" />}
        {activeTab === 'audit' && <AuditLog />}
      </div>
    </div>
  );
}