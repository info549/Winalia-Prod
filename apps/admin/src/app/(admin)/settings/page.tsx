"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useSettingsActions } from "@/hooks/actions";
import {
  SettingsTabs,
  ProfileForm,
  SecurityFormEnhanced,
  NotificationsListEnhanced,
  ActivityLog,
  SessionManagement,
  type SettingsTab,
} from "@/components/settings";

export default function SettingsPage() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab') as SettingsTab | null;
  const [activeTab, setActiveTab] = useState<SettingsTab>(tabParam || 'profile');
  const { updateProfile, updatePassword, isSubmitting } = useSettingsActions();

  useEffect(() => {
    if (tabParam && ['profile', 'security', 'notifications', 'activity', 'sessions'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          <span className="gradient-text">Settings</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your admin account settings and preferences.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
        <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="p-6">
          {activeTab === 'profile' && (
            <ProfileForm onSubmit={updateProfile} isSubmitting={isSubmitting} />
          )}

          {activeTab === 'security' && (
            <SecurityFormEnhanced onSubmit={updatePassword} isSubmitting={isSubmitting} />
          )}

          {activeTab === 'notifications' && <NotificationsListEnhanced />}

          {activeTab === 'activity' && <ActivityLog />}

          {activeTab === 'sessions' && <SessionManagement />}
        </div>
      </div>
    </div>
  );
}