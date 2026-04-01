"use client";

import React, { useState } from 'react';
import { Users, Plus, Edit2, Trash2, UserPlus, Crown } from 'lucide-react';

interface Team {
  id: string;
  name: string;
  description: string;
  leaderId: string;
  leaderName: string;
  memberCount: number;
  members: string[];
}

interface TeamGroupsPanelProps {
  teams?: Team[];
  onCreateTeam?: () => void;
  onEditTeam?: (team: Team) => void;
  onDeleteTeam?: (teamId: string) => void;
  onAddMember?: (teamId: string) => void;
}

export default function TeamGroupsPanel({
  teams = [],
  onCreateTeam,
  onEditTeam,
  onDeleteTeam,
  onAddMember,
}: TeamGroupsPanelProps) {
  const mockTeams: Team[] = teams.length > 0 ? teams : [
    {
      id: '1',
      name: 'Content Team',
      description: 'Manages blog articles and content creation',
      leaderId: 'staff_1',
      leaderName: 'Emma Journalist',
      memberCount: 5,
      members: ['staff_1', 'staff_2', 'staff_3', 'staff_4', 'staff_5'],
    },
    {
      id: '2',
      name: 'Moderation Team',
      description: 'Handles match disputes and user moderation',
      leaderId: 'staff_6',
      leaderName: 'Mike Admin',
      memberCount: 3,
      members: ['staff_6', 'staff_7', 'staff_8'],
    },
    {
      id: '3',
      name: 'Management',
      description: 'Executive team with full access',
      leaderId: 'staff_9',
      leaderName: 'Sarah Manager',
      memberCount: 2,
      members: ['staff_9', 'staff_10'],
    },
  ];

  const teamColors = [
    'from-purple-500/20 to-pink-500/20 border-purple-200 dark:border-purple-800',
    'from-blue-500/20 to-cyan-500/20 border-blue-200 dark:border-blue-800',
    'from-green-500/20 to-emerald-500/20 border-green-200 dark:border-green-800',
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Team Groups
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Organize staff into teams and departments
          </p>
        </div>
        {onCreateTeam && (
          <button
            onClick={onCreateTeam}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Create Team
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockTeams.map((team, index) => (
          <div
            key={team.id}
            className={`rounded-xl border bg-gradient-to-br ${teamColors[index % teamColors.length]} p-5 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-brand-600 dark:text-brand-400" />
              </div>
              <div className="flex items-center gap-1">
                {onEditTeam && (
                  <button
                    onClick={() => onEditTeam(team)}
                    className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
                    title="Edit team"
                  >
                    <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                )}
                {onDeleteTeam && (
                  <button
                    onClick={() => onDeleteTeam(team.id)}
                    className="p-2 rounded-lg hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
                    title="Delete team"
                  >
                    <Trash2 className="w-4 h-4 text-error-600 dark:text-error-400" />
                  </button>
                )}
              </div>
            </div>

            <div className="mb-4">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {team.name}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {team.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Crown className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                <span className="text-gray-700 dark:text-gray-300">
                  {team.leaderName}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {team.memberCount} members
                  </span>
                </div>
                {onAddMember && (
                  <button
                    onClick={() => onAddMember(team.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-xs font-medium text-brand-600 dark:text-brand-400"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Add
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {mockTeams.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400 mb-4">No teams created yet</p>
          {onCreateTeam && (
            <button
              onClick={onCreateTeam}
              className="px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
            >
              Create Your First Team
            </button>
          )}
        </div>
      )}
    </div>
  );
}
