"use client";

import React, { useState } from 'react';
import { Trophy, Medal, Award, TrendingUp, Star, Zap } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  agentName: string;
  metric: number;
  change?: number;
}

interface AgentLeaderboardProps {
  metric?: 'resolutions' | 'satisfaction' | 'response-time';
}

export default function AgentLeaderboard({ metric = 'resolutions' }: AgentLeaderboardProps) {
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly'>('weekly');

  const getLeaderboardData = (): LeaderboardEntry[] => {
    const weeklyData = {
      resolutions: [
        { rank: 1, agentName: 'Jane Smith', metric: 28, change: 3 },
        { rank: 2, agentName: 'John Doe', metric: 18, change: -1 },
        { rank: 3, agentName: 'Bob Wilson', metric: 15, change: 2 },
        { rank: 4, agentName: 'Alice Johnson', metric: 12, change: 0 },
        { rank: 5, agentName: 'Mike Brown', metric: 9, change: 1 },
      ],
      satisfaction: [
        { rank: 1, agentName: 'Jane Smith', metric: 4.9, change: 0.1 },
        { rank: 2, agentName: 'John Doe', metric: 4.8, change: 0 },
        { rank: 3, agentName: 'Bob Wilson', metric: 4.6, change: -0.2 },
        { rank: 4, agentName: 'Alice Johnson', metric: 4.5, change: 0.3 },
        { rank: 5, agentName: 'Mike Brown', metric: 4.3, change: 0.1 },
      ],
      'response-time': [
        { rank: 1, agentName: 'Jane Smith', metric: 8, change: -2 },
        { rank: 2, agentName: 'John Doe', metric: 12, change: 1 },
        { rank: 3, agentName: 'Bob Wilson', metric: 15, change: 0 },
        { rank: 4, agentName: 'Alice Johnson', metric: 18, change: -3 },
        { rank: 5, agentName: 'Mike Brown', metric: 22, change: 2 },
      ],
    };

    const monthlyData = {
      resolutions: [
        { rank: 1, agentName: 'Jane Smith', metric: 124, change: 12 },
        { rank: 2, agentName: 'Bob Wilson', metric: 98, change: 8 },
        { rank: 3, agentName: 'John Doe', metric: 87, change: -5 },
        { rank: 4, agentName: 'Alice Johnson', metric: 76, change: 3 },
        { rank: 5, agentName: 'Mike Brown', metric: 54, change: 6 },
      ],
      satisfaction: [
        { rank: 1, agentName: 'Jane Smith', metric: 4.8, change: 0.2 },
        { rank: 2, agentName: 'John Doe', metric: 4.7, change: 0.1 },
        { rank: 3, agentName: 'Bob Wilson', metric: 4.5, change: -0.1 },
        { rank: 4, agentName: 'Alice Johnson', metric: 4.4, change: 0.2 },
        { rank: 5, agentName: 'Mike Brown', metric: 4.2, change: 0 },
      ],
      'response-time': [
        { rank: 1, agentName: 'Jane Smith', metric: 9, change: -1 },
        { rank: 2, agentName: 'John Doe', metric: 13, change: 2 },
        { rank: 3, agentName: 'Bob Wilson', metric: 16, change: 1 },
        { rank: 4, agentName: 'Alice Johnson', metric: 19, change: -2 },
        { rank: 5, agentName: 'Mike Brown', metric: 24, change: 3 },
      ],
    };

    const data = timeframe === 'weekly' ? weeklyData : monthlyData;
    return data[metric] || [];
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return { icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-500/20' };
      case 2:
        return { icon: Medal, color: 'text-gray-400', bg: 'bg-gray-100 dark:bg-gray-500/20' };
      case 3:
        return { icon: Award, color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-500/20' };
      default:
        return { icon: Star, color: 'text-brand-600', bg: 'bg-brand-100 dark:bg-brand-500/20' };
    }
  };

  const getMetricLabel = () => {
    switch (metric) {
      case 'resolutions':
        return 'Tickets Resolved';
      case 'satisfaction':
        return 'Satisfaction Score';
      case 'response-time':
        return 'Avg Response Time';
      default:
        return 'Metric';
    }
  };

  const formatMetric = (value: number) => {
    switch (metric) {
      case 'resolutions':
        return value.toString();
      case 'satisfaction':
        return value.toFixed(1);
      case 'response-time':
        return `${value}m`;
      default:
        return value.toString();
    }
  };

  const leaderboardData = getLeaderboardData();

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Agent Leaderboard
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {getMetricLabel()} - {timeframe === 'weekly' ? 'This Week' : 'This Month'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setTimeframe('weekly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeframe === 'weekly'
                ? 'bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            Weekly
          </button>
          <button 
            onClick={() => setTimeframe('monthly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              timeframe === 'monthly'
                ? 'bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {leaderboardData.map((entry) => {
          const rankConfig = getRankIcon(entry.rank);
          const RankIcon = rankConfig.icon;

          return (
            <div
              key={entry.rank}
              className={`rounded-xl border border-gray-200 dark:border-gray-800 p-4 transition-all duration-200 hover:shadow-md ${
                entry.rank <= 3 ? 'bg-gradient-to-r from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900' : 'bg-gray-50 dark:bg-gray-800/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${rankConfig.bg} flex items-center justify-center flex-shrink-0`}>
                  <RankIcon className={`w-6 h-6 ${rankConfig.color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      #{entry.rank}
                    </span>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {entry.agentName}
                    </h4>
                  </div>
                  {entry.change !== undefined && (
                    <div className="flex items-center gap-1">
                      {entry.change > 0 ? (
                        <TrendingUp className="w-3 h-3 text-success-600 dark:text-success-400" />
                      ) : entry.change < 0 ? (
                        <TrendingUp className="w-3 h-3 text-error-600 dark:text-error-400 rotate-180" />
                      ) : (
                        <div className="w-3 h-3" />
                      )}
                      <span className={`text-xs font-medium ${
                        entry.change > 0 
                          ? 'text-success-600 dark:text-success-400' 
                          : entry.change < 0 
                          ? 'text-error-600 dark:text-error-400' 
                          : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {entry.change > 0 ? '+' : ''}{entry.change !== 0 ? Math.abs(entry.change) : 'No change'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatMetric(entry.metric)}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {getMetricLabel().split(' ')[0]}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">Total Agents</span>
          <span className="font-semibold text-gray-900 dark:text-white">{leaderboardData.length}</span>
        </div>
      </div>
    </div>
  );
}
