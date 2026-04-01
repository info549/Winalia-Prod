import React from 'react';
import Link from 'next/link';
import { Gamepad2, Users, Clock } from 'lucide-react';

interface Match {
  id: string;
  game: string;
  team1: string;
  team2: string;
  status: 'live' | 'upcoming' | 'completed';
  startTime: Date;
  viewers?: number;
}

const mockMatches: Match[] = [
  {
    id: '1',
    game: 'CS:GO',
    team1: 'Team Alpha',
    team2: 'Team Beta',
    status: 'live',
    startTime: new Date(Date.now() - 30 * 60000),
    viewers: 234,
  },
  {
    id: '2',
    game: 'Valorant',
    team1: 'Phoenix Squad',
    team2: 'Viper Elite',
    status: 'live',
    startTime: new Date(Date.now() - 15 * 60000),
    viewers: 156,
  },
  {
    id: '3',
    game: 'League of Legends',
    team1: 'Dragon Slayers',
    team2: 'Baron Hunters',
    status: 'upcoming',
    startTime: new Date(Date.now() + 45 * 60000),
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'live':
      return 'bg-error-100 dark:bg-error-900/20 text-error-700 dark:text-error-400';
    case 'upcoming':
      return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400';
    default:
      return 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400';
  }
};

const formatTime = (date: Date) => {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const minutes = Math.abs(Math.floor(diff / 60000));
  
  if (diff < 0) {
    return `${minutes}m ago`;
  }
  return `in ${minutes}m`;
};

export function ActiveMatchesWidget() {
  const liveMatches = mockMatches.filter(m => m.status === 'live');

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
            <Gamepad2 className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Active Matches</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{liveMatches.length} live now</p>
          </div>
        </div>
        <Link
          href="/matches"
          className="text-sm text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium"
        >
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {mockMatches.slice(0, 4).map((match) => (
          <Link
            key={match.id}
            href={`/matches/${match.id}`}
            className="block p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-transparent hover:border-brand-200 dark:hover:border-brand-800"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{match.game}</span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(match.status)}`}>
                    {match.status === 'live' && <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-error-600 dark:bg-error-400 animate-pulse" /> Live</span>}
                    {match.status === 'upcoming' && 'Upcoming'}
                  </span>
                </div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {match.team1} <span className="text-gray-400 dark:text-gray-600">vs</span> {match.team2}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTime(match.startTime)}
              </span>
              {match.viewers && (
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {match.viewers} watching
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {mockMatches.length === 0 && (
        <div className="text-center py-8">
          <Gamepad2 className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No active matches</p>
        </div>
      )}
    </div>
  );
}
