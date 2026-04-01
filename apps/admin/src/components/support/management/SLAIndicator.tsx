"use client";

import React from 'react';
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface SLAIndicatorProps {
  status: 'compliant' | 'warning' | 'breached';
  timeRemaining?: number;
  slaType?: 'response' | 'resolution';
  compact?: boolean;
}

export default function SLAIndicator({ 
  status, 
  timeRemaining, 
  slaType = 'response',
  compact = false 
}: SLAIndicatorProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'compliant':
        return {
          icon: CheckCircle2,
          color: 'text-success-600 dark:text-success-400',
          bg: 'bg-success-100 dark:bg-success-500/20',
          border: 'border-success-200 dark:border-success-800',
          label: 'On Track',
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          color: 'text-warning-600 dark:text-warning-400',
          bg: 'bg-warning-100 dark:bg-warning-500/20',
          border: 'border-warning-200 dark:border-warning-800',
          label: 'At Risk',
        };
      case 'breached':
        return {
          icon: AlertTriangle,
          color: 'text-error-600 dark:text-error-400',
          bg: 'bg-error-100 dark:bg-error-500/20',
          border: 'border-error-200 dark:border-error-800',
          label: 'Breached',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  const formatTimeRemaining = (minutes?: number) => {
    if (!minutes) return 'N/A';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  if (compact) {
    return (
      <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full border ${config.border} ${config.bg}`}>
        <Icon className={`w-3 h-3 ${config.color}`} />
        <span className={`text-xs font-medium ${config.color}`}>
          {config.label}
        </span>
      </div>
    );
  }

  return (
    <div className={`rounded-lg border ${config.border} ${config.bg} p-3`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-4 h-4 ${config.color}`} />
        <span className={`text-sm font-medium ${config.color}`}>
          SLA {config.label}
        </span>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {slaType === 'response' ? 'First Response' : 'Resolution'} SLA
        </p>
        {timeRemaining !== undefined && (
          <p className={`text-sm font-semibold ${config.color}`}>
            {status === 'breached' ? 'Overdue by ' : 'Time remaining: '}
            {formatTimeRemaining(Math.abs(timeRemaining))}
          </p>
        )}
      </div>
    </div>
  );
}
