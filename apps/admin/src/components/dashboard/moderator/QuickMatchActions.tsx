import React from 'react';
import Link from 'next/link';
import { Gamepad2, AlertTriangle, MessageSquare, Eye } from 'lucide-react';

export function QuickMatchActions() {
  const actions = [
    {
      label: 'View Matches',
      icon: Gamepad2,
      href: '/matches',
      color: 'brand',
    },
    {
      label: 'Check Disputes',
      icon: AlertTriangle,
      href: '/disputes',
      color: 'warning',
    },
    {
      label: 'Monitor Chats',
      icon: MessageSquare,
      href: '/matches?tab=chat',
      color: 'blue',
    },
    {
      label: 'View Reports',
      icon: Eye,
      href: '/disputes?status=open',
      color: 'purple',
    },
  ];

  const colorStyles = {
    brand: 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/30 border-brand-200 dark:border-brand-800',
    warning: 'bg-warning-50 dark:bg-warning-900/20 text-warning-600 dark:text-warning-400 hover:bg-warning-100 dark:hover:bg-warning-900/30 border-warning-200 dark:border-warning-800',
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 border-blue-200 dark:border-blue-800',
    purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 border-purple-200 dark:border-purple-800',
  };

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${colorStyles[action.color as keyof typeof colorStyles]}`}
          >
            <action.icon className="w-6 h-6 mb-2" />
            <span className="text-sm font-medium text-center">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
