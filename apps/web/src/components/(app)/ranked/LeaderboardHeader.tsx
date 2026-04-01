'use client';

import { Trophy } from 'lucide-react';

export default function LeaderboardHeader() {
  return (
    <div className="border-b border-slate-100 bg-slate-50 px-3 sm:px-6 py-3 sm:py-4 text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-winalia-violet/10 text-winalia-violet">
            <Trophy className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Global Leaderboard</h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse dark:bg-emerald-400" />
            Live
          </span>
        </div>
      </div>
    </div>
  );
}
