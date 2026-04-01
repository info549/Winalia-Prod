import React from 'react';
import Image from 'next/image';
import { Gift } from 'lucide-react';
import type { RewardType } from '@/types/battlePass';

interface RewardIconProps {
  type: RewardType;
  iconUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function RewardIcon({ type, iconUrl, size = 'md' }: RewardIconProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  if (iconUrl) {
    return (
      <div className={`relative ${sizeClasses[size]} rounded flex-shrink-0`}>
        <Image
          src={iconUrl}
          alt={type}
          fill
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`${sizeClasses[size]} rounded-lg bg-surface-alt flex items-center justify-center flex-shrink-0`}>
      <Gift className={`${size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-6 h-6'} text-text-color-secondary`} />
    </div>
  );
}
