import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, ShieldCheck, MessageSquare, AlertTriangle, Megaphone, Download } from 'lucide-react';
import { ExportReportsModal } from '@/components/common/ExportReportsModal';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ElementType;
  href?: string;
  onClick?: () => void;
  badge?: number;
  color: string;
}

export function QuickActionsBar() {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const quickActions: QuickAction[] = [
    {
      id: 'deposits',
      label: 'Approve Deposits',
      icon: CheckCircle,
      href: '/deposits?status=pending',
      badge: 5,
      color: 'bg-success-100 text-success-700 dark:bg-success-500/20 dark:text-success-400',
    },
    {
      id: 'kyc',
      label: 'Review KYC',
      icon: ShieldCheck,
      href: '/kyc',
      badge: 3,
      color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    },
    {
      id: 'tickets',
      label: 'Respond to Tickets',
      icon: MessageSquare,
      href: '/support',
      badge: 8,
      color: 'bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-400',
    },
    {
      id: 'disputes',
      label: 'View Disputes',
      icon: AlertTriangle,
      href: '/disputes',
      badge: 2,
      color: 'bg-warning-100 text-warning-700 dark:bg-warning-500/20 dark:text-warning-400',
    },
    {
      id: 'announcement',
      label: 'Create Announcement',
      icon: Megaphone,
      href: '/blog/new',
      color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
    },
    {
      id: 'reports',
      label: 'Export Reports',
      icon: Download,
      onClick: () => setIsExportModalOpen(true),
      color: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    },
  ];

  return (
    <>
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            const content = (
              <div className={`flex flex-col items-center gap-2 p-4 rounded-xl ${action.color} transition-all duration-200 hover:scale-105 hover:shadow-lg`}>
                <div className="relative">
                  <Icon className="w-6 h-6" />
                  {action.badge && action.badge > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-error-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {action.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-center">
                  {action.label}
                </span>
              </div>
            );

            if (action.onClick) {
              return (
                <button
                  key={action.id}
                  onClick={action.onClick}
                  className="relative group"
                >
                  {content}
                </button>
              );
            }

            return (
              <Link
                key={action.id}
                href={action.href || '#'}
                className="relative group"
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>

      <ExportReportsModal 
        isOpen={isExportModalOpen} 
        onClose={() => setIsExportModalOpen(false)} 
      />
    </>
  );
}
