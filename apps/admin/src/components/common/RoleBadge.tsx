import React from 'react';
import { StaffRole } from '@/types';
import { Shield, Crown, Eye, PenTool } from 'lucide-react';

interface RoleBadgeProps {
  role: StaffRole;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const roleConfig = {
  management: {
    label: 'Management',
    icon: Crown,
    color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  },
  admin: {
    label: 'Admin',
    icon: Shield,
    color: 'bg-brand-100 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-800',
  },
  moderator: {
    label: 'Moderator',
    icon: Eye,
    color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  },
  journalist: {
    label: 'Journalist',
    icon: PenTool,
    color: 'bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800',
  },
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-2 text-base',
};

const iconSizes = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
};

export function RoleBadge({ role, showIcon = true, size = 'md' }: RoleBadgeProps) {
  const config = roleConfig[role];
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center gap-1.5 rounded-lg border font-medium ${config.color} ${sizeClasses[size]}`}>
      {showIcon && <Icon className={iconSizes[size]} />}
      <span>{config.label}</span>
    </div>
  );
}
