"use client";

import React, { useState } from 'react';
import { AlertTriangle, ChevronDown, Zap, Info } from 'lucide-react';
import { 
  type TicketPriority, 
  type TicketCategory,
  priorityLevels,
  determinePriority,
  getPriorityForCategory 
} from '@/config/support/categorySeverity';

interface PriorityManagerProps {
  currentPriority: TicketPriority;
  category?: TicketCategory;
  onPriorityChange: (priority: TicketPriority) => void;
  disabled?: boolean;
  showAutoSuggestion?: boolean;
}

export default function PriorityManager({ 
  currentPriority, 
  category,
  onPriorityChange, 
  disabled = false,
  showAutoSuggestion = true 
}: PriorityManagerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const priorities: TicketPriority[] = ['low', 'medium', 'high', 'urgent'];
  
  const currentPriorityData = priorityLevels[currentPriority];
  const suggestedPriority = category ? getPriorityForCategory(category) : null;
  const showSuggestion = showAutoSuggestion && suggestedPriority && suggestedPriority !== currentPriority;

  const handlePriorityChange = (newPriority: TicketPriority) => {
    onPriorityChange(newPriority);
    setIsOpen(false);
  };

  const getPriorityIcon = (priority: TicketPriority) => {
    switch (priority) {
      case 'urgent':
        return Zap;
      case 'high':
      case 'medium':
        return AlertTriangle;
      default:
        return Info;
    }
  };

  const CurrentIcon = getPriorityIcon(currentPriority);

  return (
    <div className="space-y-2">
      <div className="relative">
        <button
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border-2 ${currentPriorityData.border} ${currentPriorityData.bg} transition-all hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${currentPriorityData.bg} flex items-center justify-center`}>
              <CurrentIcon className={`w-5 h-5 ${currentPriorityData.color}`} />
            </div>
            <div className="text-left">
              <p className={`text-sm font-semibold ${currentPriorityData.color}`}>
                {currentPriorityData.label} Priority
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Weight: {currentPriorityData.weight}/4
              </p>
            </div>
          </div>
          {!disabled && (
            <ChevronDown className={`w-5 h-5 ${currentPriorityData.color} transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          )}
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-full left-0 right-0 mt-2 z-20 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl overflow-hidden">
              {priorities.map((priority) => {
                const priorityData = priorityLevels[priority];
                const Icon = getPriorityIcon(priority);
                const isSelected = priority === currentPriority;
                const isSuggested = priority === suggestedPriority;
                
                return (
                  <button
                    key={priority}
                    onClick={() => handlePriorityChange(priority)}
                    disabled={isSelected}
                    className={`w-full flex items-start gap-3 px-4 py-3 transition-colors ${
                      isSelected
                        ? 'bg-gray-50 dark:bg-gray-800/50 cursor-default'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    } border-b border-gray-100 dark:border-gray-800 last:border-b-0`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${priorityData.bg} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${priorityData.color}`} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className={`text-sm font-semibold ${priorityData.color}`}>
                          {priorityData.label}
                        </p>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-500/20 text-xs font-medium text-brand-600 dark:text-brand-400">
                            Current
                          </span>
                        )}
                        {isSuggested && !isSelected && (
                          <span className="px-2 py-0.5 rounded-full bg-success-100 dark:bg-success-500/20 text-xs font-medium text-success-600 dark:text-success-400">
                            Suggested
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        Weight: {priorityData.weight}/4
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

    </div>
  );
}
