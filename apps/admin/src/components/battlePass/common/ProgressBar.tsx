import React from 'react';

interface ProgressBarProps {
  current: number;
  max: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'brand' | 'success' | 'warning' | 'error';
}

export function ProgressBar({ 
  current, 
  max, 
  showLabel = true, 
  size = 'md',
  color = 'brand'
}: ProgressBarProps) {
  const percentage = Math.min(Math.round((current / max) * 100), 100);

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  const colorClasses = {
    brand: 'bg-gradient-to-r from-purple-500 to-pink-500',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500',
    error: 'bg-gradient-to-r from-red-500 to-rose-500',
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`flex-1 ${heightClasses[size]} bg-surface-alt rounded-full overflow-hidden`}>
        <div
          className={`${heightClasses[size]} ${colorClasses[color]} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-text-color-muted w-10 text-right">
          {percentage}%
        </span>
      )}
    </div>
  );
}
