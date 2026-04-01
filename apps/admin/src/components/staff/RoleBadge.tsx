import React from 'react';
import type { StaffRole } from '@/types';

const roleColors: Record<StaffRole, string> = {
  management: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
  admin: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
  moderator: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400',
  journalist: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
};

interface RoleBadgeProps {
  role: StaffRole;
  className?: string;
}

export function RoleBadge({ role, className = '' }: RoleBadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${roleColors[role]} ${className}`}>
      {role}
    </span>
  );
}
