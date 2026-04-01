'use client';

import { memo } from 'react';
import { Check, Copy } from 'lucide-react';

export interface MapCodeCardProps {
  mapCode: string;
  copied: boolean;
  onCopy: () => void;
  className?: string;
}

function MapCodeCard({ mapCode, copied, onCopy, className = '' }: MapCodeCardProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <h4 className="text-xs font-bold text-gray-900 dark:text-white text-center">
        Winalia Realistic Map
      </h4>
      <div className="relative flex items-center justify-center gap-2 rounded-lg overflow-hidden shadow-lg shadow-winalia-violet/20 px-3 py-2.5">
        {/* Gradient background */}
        <span className="absolute inset-0 bg-gradient-to-r from-winalia-violet to-winalia-rose" />
        {/* Content */}
        <span className="relative z-10 font-mono text-sm font-bold text-white">{mapCode}</span>
        <button 
          onClick={onCopy}
          className="relative z-10 flex-shrink-0 rounded p-1 hover:bg-white/20 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 focus:ring-offset-1 focus:ring-offset-transparent transition-colors group"
          title="Copy map code"
          aria-label={`Copy map code: ${mapCode}`}
          type="button"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-400" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-white/60 group-hover:text-white transition-colors" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}

export default memo(MapCodeCard);
