"use client";

import React, { useState } from 'react';
import { CheckCircle2, Clock, AlertCircle, XCircle, ChevronDown } from 'lucide-react';

interface StatusControllerProps {
  currentStatus: 'open' | 'in_progress' | 'resolved' | 'closed';
  onStatusChange: (status: 'open' | 'in_progress' | 'resolved' | 'closed') => void;
  disabled?: boolean;
}

export default function StatusController({ currentStatus, onStatusChange, disabled = false }: StatusControllerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const statuses = [
    {
      value: 'open' as const,
      label: 'Open',
      icon: AlertCircle,
      color: 'text-warning-600 dark:text-warning-400',
      bg: 'bg-warning-100 dark:bg-warning-500/20',
      border: 'border-warning-200 dark:border-warning-800',
      description: 'Ticket is waiting for assignment',
    },
    {
      value: 'in_progress' as const,
      label: 'In Progress',
      icon: Clock,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-100 dark:bg-blue-500/20',
      border: 'border-blue-200 dark:border-blue-800',
      description: 'Agent is working on this ticket',
    },
    {
      value: 'resolved' as const,
      label: 'Resolved',
      icon: CheckCircle2,
      color: 'text-success-600 dark:text-success-400',
      bg: 'bg-success-100 dark:bg-success-500/20',
      border: 'border-success-200 dark:border-success-800',
      description: 'Issue has been resolved',
    },
    {
      value: 'closed' as const,
      label: 'Closed',
      icon: XCircle,
      color: 'text-gray-600 dark:text-gray-400',
      bg: 'bg-gray-100 dark:bg-gray-500/20',
      border: 'border-gray-200 dark:border-gray-800',
      description: 'Ticket is closed and archived',
    },
  ];

  const currentStatusData = statuses.find(s => s.value === currentStatus) || statuses[0];
  const CurrentIcon = currentStatusData.icon;

  const handleStatusChange = (newStatus: typeof currentStatus) => {
    onStatusChange(newStatus);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border-2 ${currentStatusData.border} ${currentStatusData.bg} transition-all hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg ${currentStatusData.bg} flex items-center justify-center`}>
            <CurrentIcon className={`w-5 h-5 ${currentStatusData.color}`} />
          </div>
          <div className="text-left">
            <p className={`text-sm font-semibold ${currentStatusData.color}`}>
              {currentStatusData.label}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Current Status
            </p>
          </div>
        </div>
        {!disabled && (
          <ChevronDown className={`w-5 h-5 ${currentStatusData.color} transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-2 z-20 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl overflow-hidden">
            {statuses.map((status) => {
              const Icon = status.icon;
              const isSelected = status.value === currentStatus;
              
              return (
                <button
                  key={status.value}
                  onClick={() => handleStatusChange(status.value)}
                  disabled={isSelected}
                  className={`w-full flex items-start gap-3 px-4 py-3 transition-colors ${
                    isSelected
                      ? 'bg-gray-50 dark:bg-gray-800/50 cursor-default'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  } border-b border-gray-100 dark:border-gray-800 last:border-b-0`}
                >
                  <div className={`w-10 h-10 rounded-lg ${status.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${status.color}`} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm font-semibold ${status.color}`}>
                        {status.label}
                      </p>
                      {isSelected && (
                        <span className="px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-xs font-medium text-brand-600 dark:text-brand-400">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {status.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
