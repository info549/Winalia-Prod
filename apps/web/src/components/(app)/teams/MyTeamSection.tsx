'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Users,
  Calendar,
  UserPlus,
  Settings,
  Trophy,
  Target,
  Star,
  Medal,
  Crown,
  MoreHorizontal,
  Swords,
  ChevronRight,
  Camera,
} from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import WCoinIcon from '@/components/shared/WCoinIcon';

type TeamMember = {
  id: number;
  username: string;
  role: string;
  avatar: string;
  status: string;
  kills: number;
  wins: number;
};

export type TeamData = {
  id: number;
  name: string;
  tag: string;
  logo?: string;
  rank: number;
  wins: number;
  losses: number;
  winRate: number;
  totalEarnings: number;
  members: TeamMember[];
  createdAt: string;
  inviteCode?: string;
};

type RecentMatch = {
  id: number;
  opponent: string;
  result: 'win' | 'loss';
  score: string;
  date: string;
  earnings: number;
};

type MyTeamSectionProps = {
  myTeam: TeamData;
  recentMatches: RecentMatch[];
  getRoleColor: (role: string) => string;
  getStatusColor: (status: string) => string;
  onInviteClick: () => void;
  onSettingsClick: () => void;
  onAvatarClick: () => void;
  onMemberOptionsClick: (memberId: number) => void;
};

export default function MyTeamSection({
  myTeam,
  recentMatches,
  getRoleColor,
  getStatusColor,
  onInviteClick,
  onSettingsClick,
  onAvatarClick,
  onMemberOptionsClick,
}: MyTeamSectionProps) {
  const variants = useAccessibleVariants();
  const fallbackInitials = myTeam.name.slice(0, 2).toUpperCase();

  return (
    <motion.div
      key="my-team"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      {/* Team Overview Card */}
      <motion.div
        variants={variants.fadeInUp(25)}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-winalia-violet to-winalia-rose p-6 text-white shadow-2xl"
      >
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29tcG9zaXRlIGluPSJTb3VyY2VHcmFwaGljIiBvcGVyYXRvcj0iaW4iIGluMj0iQmFja2dyb3VuZEltYWdlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDciLz48L3N2Zz4=')]"
        />

        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onAvatarClick}
                className="group relative h-20 w-20 rounded-2xl overflow-hidden ring-4 ring-white/20 transition focus:outline-none focus:ring-4 focus:ring-white/40"
                aria-label="Change team avatar"
              >
                {myTeam.logo ? (
                  <Image
                    src={myTeam.logo}
                    alt={myTeam.name}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6f3afc] via-[#8a4af7] to-[#b15cff] text-2xl font-bold text-white">
                    {fallbackInitials}
                  </div>
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-2xl bg-black/40 opacity-0 transition group-hover:opacity-100">
                  <Camera className="h-5 w-5" />
                  <span className="text-[11px] font-semibold">Change</span>
                </div>
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">{myTeam.name}</h2>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium">[{myTeam.tag}]</span>
                </div>
                <p className="text-sm text-white/80">Team Rank: #{myTeam.rank}</p>
                <div className="mt-2 flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-white/70">
                    <Users className="h-3 w-3" />
                    {myTeam.members.length} members
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/70">
                    <Calendar className="h-3 w-3" />
                    Since {new Date(myTeam.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onInviteClick}
                className="inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/30"
              >
                <UserPlus className="h-4 w-4" />
                Invite
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onSettingsClick}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-winalia-violet shadow-lg transition-colors hover:bg-white/90"
              >
                <Settings className="h-4 w-4" />
                Settings
              </motion.button>
            </div>
          </div>

          {/* Team Stats */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Wins', value: myTeam.wins, icon: Trophy },
              { label: 'Win Rate', value: `${myTeam.winRate}%`, icon: Target },
              { label: 'Total Earnings', value: myTeam.totalEarnings, icon: Star, showCoin: true },
              { label: 'Team Rank', value: `#${myTeam.rank}`, icon: Medal },
            ].map((stat) => {
              const IconComponent = stat.icon;
              return (
                <div key={stat.label} className="rounded-xl bg-white/10 p-3 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <IconComponent className="h-4 w-4 text-white/70" />
                    <span className="text-xs text-white/70">{stat.label}</span>
                  </div>
                  <p className="text-xl font-bold">{'showCoin' in stat && stat.showCoin ? <span className="inline-flex items-center gap-1">{stat.value}<WCoinIcon size={22} /></span> : stat.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Decorative elements */}
        <motion.div
          animate={{ opacity: [0.5, 0.7, 0.5], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 h-48 w-48 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/10 blur-3xl"
        />
      </motion.div>

      {/* Members & Recent Matches Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Team Members */}
        <motion.div
          variants={variants.fadeInUp(30)}
          className="rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
        >
          <div className="border-b border-gray-200 bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-winalia-violet/10 text-winalia-violet dark:bg-winalia-violet/20">
                  <Users className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">Team Members</h3>
              </div>
              <span className="text-xs text-gray-500 dark:text-white/50">{myTeam.members.length}/5 members</span>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {myTeam.members.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.03)' }}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3 transition-colors dark:border-white/5 dark:bg-white/[0.02]"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full overflow-hidden ring-2 ring-gray-200 dark:ring-white/10">
                      <Image
                        src={member.avatar}
                        alt={member.username}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full ${getStatusColor(member.status)} ring-2 ring-white dark:ring-[#0d111f]`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900 dark:text-white">{member.username}</p>
                      {member.role === 'Captain' && <Crown className="h-3.5 w-3.5 text-amber-400" />}
                    </div>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${getRoleColor(member.role)}`}>
                      {member.role}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{member.wins} wins</p>
                    <p className="text-xs text-gray-500 dark:text-white/50">{member.kills} kills</p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => onMemberOptionsClick(member.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="rounded-lg border border-gray-200 bg-gray-100 p-2 text-gray-600 hover:text-gray-900 transition-colors dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:text-white"
                    aria-label={`Options for ${member.username}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Matches */}
        <motion.div
          variants={variants.fadeInUp(35)}
          className="rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
        >
          <div className="border-b border-gray-200 bg-gray-50 px-3 sm:px-6 py-3 sm:py-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-winalia-rose/10 text-winalia-rose dark:bg-winalia-rose/20">
                  <Swords className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">Recent Matches</h3>
              </div>
              <motion.button whileHover={{ x: 2 }} className="flex items-center gap-1 text-xs font-medium text-winalia-violet hover:text-winalia-rose transition-colors">
                View All
                <ChevronRight className="h-3 w-3" />
              </motion.button>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {recentMatches.map((match, index) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.03)' }}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3 transition-colors dark:border-white/5 dark:bg-white/[0.02]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      match.result === 'win' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}
                  >
                    {match.result === 'win' ? <Trophy className="h-5 w-5" /> : <Target className="h-5 w-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">vs {match.opponent}</p>
                    <p className="text-xs text-gray-500 dark:text-white/50">{match.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`text-sm font-bold ${match.result === 'win' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {match.score}
                    </p>
                    {match.earnings > 0 && <p className="text-xs text-emerald-400 inline-flex items-center gap-0.5">+{match.earnings}<WCoinIcon size={16} /></p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
