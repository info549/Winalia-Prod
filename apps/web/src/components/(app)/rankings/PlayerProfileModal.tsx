'use client';

import { motion } from 'framer-motion';
import { X, Trophy, Target, TrendingUp, Award, Calendar, Users, Star } from 'lucide-react';
import Image from 'next/image';

interface PlayerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  player?: {
    rank: number;
    username: string;
    avatar: string;
    division: string;
    elo: number;
    wins: number;
    losses: number;
    winRate: number;
    kills: number;
    avgPlacement: number;
    joinedDate: string;
    team?: string;
  };
}

export default function PlayerProfileModal({ isOpen, onClose, player }: PlayerProfileModalProps) {
  if (!isOpen || !player) return null;

  const stats = [
    { label: 'Total Wins', value: player.wins, icon: Trophy, color: 'text-amber-400' },
    { label: 'Win Rate', value: `${player.winRate}%`, icon: TrendingUp, color: 'text-emerald-400' },
    { label: 'Total Kills', value: player.kills, icon: Target, color: 'text-red-400' },
    { label: 'Avg. Placement', value: `#${player.avgPlacement}`, icon: Award, color: 'text-purple-400' },
  ];

  const recentMatches = [
    { id: 1, result: 'Win', placement: 1, kills: 12, date: '2 hours ago' },
    { id: 2, result: 'Loss', placement: 15, kills: 5, date: '5 hours ago' },
    { id: 3, result: 'Win', placement: 1, kills: 8, date: '1 day ago' },
    { id: 4, result: 'Win', placement: 2, kills: 10, date: '1 day ago' },
    { id: 5, result: 'Loss', placement: 23, kills: 3, date: '2 days ago' },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl max-h-[90vh] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1629] to-[#0a0f1d] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0d1629]/95 backdrop-blur-sm p-6">
          <h2 className="text-lg font-bold text-white">Player Profile</h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </div>

        <div className="p-6 space-y-6">
          {/* Player Header */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl ring-4 ring-winalia-violet/30">
                <Image src={player.avatar} alt={player.username} fill className="object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-winalia-violet to-winalia-rose text-xs font-bold text-white shadow-lg">
                #{player.rank}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white">{player.username}</h3>
              <div className="mt-1 flex items-center gap-2">
                <span className="rounded-full bg-winalia-violet/20 px-3 py-1 text-xs font-medium text-winalia-violet">
                  {player.division}
                </span>
                <span className="text-sm text-white/60">{player.elo} ELO</span>
              </div>
              {player.team && (
                <div className="mt-2 flex items-center gap-1.5 text-sm text-white/60">
                  <Users className="h-4 w-4" />
                  <span>{player.team}</span>
                </div>
              )}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-4 text-center"
                >
                  <IconComponent className={`mx-auto h-6 w-6 ${stat.color}`} />
                  <p className="mt-2 text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs text-white/50">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Win/Loss Record */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <h4 className="text-sm font-semibold text-white mb-3">Match Record</h4>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-emerald-400">{player.wins}</span>
                  <span className="text-sm text-white/50">Wins</span>
                </div>
              </div>
              <div className="h-12 w-px bg-white/10" />
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-red-400">{player.losses}</span>
                  <span className="text-sm text-white/50">Losses</span>
                </div>
              </div>
              <div className="h-12 w-px bg-white/10" />
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-white">{player.wins + player.losses}</span>
                  <span className="text-sm text-white/50">Total</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Matches */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Recent Matches</h4>
            <div className="space-y-2">
              {recentMatches.map((match) => (
                <div
                  key={match.id}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        match.result === 'Win' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {match.result === 'Win' ? <Trophy className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{match.result}</p>
                      <p className="text-xs text-white/50">{match.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="text-right">
                      <p className="text-white/60">Placement</p>
                      <p className="font-semibold text-white">#{match.placement}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60">Kills</p>
                      <p className="font-semibold text-white">{match.kills}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Member Since */}
          <div className="flex items-center gap-2 text-sm text-white/60">
            <Calendar className="h-4 w-4" />
            <span>Member since {player.joinedDate}</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}
