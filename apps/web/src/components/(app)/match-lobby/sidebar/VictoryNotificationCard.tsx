'use client';

import { memo } from 'react';

export interface VictoryNotificationCardProps {
  playerName: string;
  className?: string;
}

function VictoryNotificationCard({ playerName, className = '' }: VictoryNotificationCardProps) {
  return (
    <div className={`rounded-2xl border border-gray-300 dark:border-white/10 bg-gradient-to-b from-white/5 to-transparent p-4 ${className}`}>
      <p className="text-sm text-gray-900 dark:text-white">
        <span className="font-bold">{playerName}</span> declared victory. The result is under review for up to 15 minutes.
      </p>
    </div>
  );
}

export default memo(VictoryNotificationCard);
