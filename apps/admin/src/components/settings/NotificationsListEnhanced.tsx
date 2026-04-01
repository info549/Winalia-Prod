import React, { useState } from 'react';
import { Bell, Mail, Smartphone, Volume2, DollarSign, Users, AlertTriangle, Settings as SettingsIcon } from 'lucide-react';
import { NotificationCategory } from './notifications/NotificationCategory';
import { SaveButton } from './common/SaveButton';

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  emailEnabled: boolean;
  inAppEnabled: boolean;
  category: 'transactions' | 'users' | 'platform' | 'system';
}

const initialNotifications: NotificationItem[] = [
  // Transactions
  {
    id: 'deposits',
    title: 'New Deposits',
    description: 'Get notified when new deposits need review',
    emailEnabled: true,
    inAppEnabled: true,
    category: 'transactions',
  },
  {
    id: 'withdrawals',
    title: 'New Withdrawals',
    description: 'Get notified when withdrawals need processing',
    emailEnabled: true,
    inAppEnabled: true,
    category: 'transactions',
  },
  // Users
  {
    id: 'kyc',
    title: 'KYC Submissions',
    description: 'Get notified when users submit KYC documents',
    emailEnabled: true,
    inAppEnabled: true,
    category: 'users',
  },
  {
    id: 'user-reports',
    title: 'User Reports',
    description: 'Get notified when users are reported',
    emailEnabled: false,
    inAppEnabled: true,
    category: 'users',
  },
  // Platform
  {
    id: 'disputes',
    title: 'New Disputes',
    description: 'Get notified when disputes are opened',
    emailEnabled: true,
    inAppEnabled: true,
    category: 'platform',
  },
  {
    id: 'support',
    title: 'Support Tickets',
    description: 'Get notified for new support tickets',
    emailEnabled: true,
    inAppEnabled: true,
    category: 'platform',
  },
  // System
  {
    id: 'updates',
    title: 'System Updates',
    description: 'Get notified about platform updates',
    emailEnabled: false,
    inAppEnabled: true,
    category: 'system',
  },
  {
    id: 'maintenance',
    title: 'Maintenance Alerts',
    description: 'Get notified about scheduled maintenance',
    emailEnabled: true,
    inAppEnabled: true,
    category: 'system',
  },
];

const categories = [
  { id: 'transactions', label: 'Transactions', icon: Bell, color: 'text-brand-600 dark:text-brand-400' },
  { id: 'users', label: 'User Management', icon: Bell, color: 'text-blue-600 dark:text-blue-400' },
  { id: 'platform', label: 'Platform Activity', icon: Bell, color: 'text-purple-600 dark:text-purple-400' },
  { id: 'system', label: 'System Notifications', icon: Bell, color: 'text-orange-600 dark:text-orange-400' },
];

export function NotificationsListEnhanced() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['transactions', 'users', 'platform', 'system']);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [frequency, setFrequency] = useState('instant');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleEmail = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, emailEnabled: !notif.emailEnabled } : notif
      )
    );
  };

  const toggleInApp = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, inAppEnabled: !notif.inAppEnabled } : notif
      )
    );
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const selectAllInCategory = (category: string, type: 'email' | 'inApp', value: boolean) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.category === category
          ? { ...notif, [type === 'email' ? 'emailEnabled' : 'inAppEnabled']: value }
          : notif
      )
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    // TODO: Save to backend
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Global Settings */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Global Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
                <Bell className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">Notification Frequency</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">How often to receive notifications</p>
              </div>
            </div>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm"
            >
              <option value="instant">Instant</option>
              <option value="hourly">Hourly Digest</option>
              <option value="daily">Daily Digest</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center">
                <Volume2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">Sound Notifications</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Play sound for new notifications</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 dark:peer-focus:ring-brand-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-500"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Notification Categories */}
      {categories.map((category) => {
        const categoryNotifications = notifications.filter(n => n.category === category.id);
        const CategoryIcon = category.icon;

        return (
          <div key={category.id} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <CategoryIcon className={`w-5 h-5 ${category.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{category.label}</h3>
            </div>

            <div className="space-y-1">
              {categoryNotifications.map((notification, index) => (
                <div
                  key={notification.id}
                  className={`flex items-center justify-between py-3 ${
                    index < categoryNotifications.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''
                  }`}
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white text-sm">{notification.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{notification.description}</p>
                  </div>
                  <div className="flex items-center gap-4 ml-4">
                    {/* Email Toggle */}
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notification.emailEnabled}
                          onChange={() => toggleEmail(notification.id)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-300 dark:peer-focus:ring-brand-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-brand-500"></div>
                      </label>
                    </div>
                    {/* In-App Toggle */}
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-gray-400" />
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notification.inAppEnabled}
                          onChange={() => toggleInApp(notification.id)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-300 dark:peer-focus:ring-brand-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-brand-500"></div>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 p-4">
        <div className="flex items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>Email Notifications</span>
          </div>
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span>In-App Notifications</span>
          </div>
        </div>
      </div>
    </div>
  );
}
