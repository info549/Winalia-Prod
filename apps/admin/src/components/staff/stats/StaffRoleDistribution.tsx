"use client";

import React from 'react';
import { Shield, UserCog, Briefcase, Pen } from 'lucide-react';

interface RoleData {
  role: string;
  count: number;
  percentage: number;
  color: string;
  icon: React.ElementType;
}

interface StaffRoleDistributionProps {
  stats: {
    management: number;
    admin: number;
    moderator: number;
    journalist?: number;
    total: number;
  };
}

export default function StaffRoleDistribution({ stats }: StaffRoleDistributionProps) {
  const roles: RoleData[] = [
    {
      role: 'Management',
      count: stats.management,
      percentage: stats.total > 0 ? (stats.management / stats.total) * 100 : 0,
      color: '#a855f7',
      icon: Shield,
    },
    {
      role: 'Admins',
      count: stats.admin,
      percentage: stats.total > 0 ? (stats.admin / stats.total) * 100 : 0,
      color: '#3b82f6',
      icon: UserCog,
    },
    {
      role: 'Moderators',
      count: stats.moderator,
      percentage: stats.total > 0 ? (stats.moderator / stats.total) * 100 : 0,
      color: '#06b6d4',
      icon: Briefcase,
    },
    {
      role: 'Journalists',
      count: stats.journalist || 0,
      percentage: stats.total > 0 ? ((stats.journalist || 0) / stats.total) * 100 : 0,
      color: '#f97316',
      icon: Pen,
    },
  ];

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Role Distribution
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Staff breakdown by role
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Donut Chart */}
        <div className="relative flex-shrink-0">
          <svg width="200" height="200" viewBox="0 0 200 200" className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="30"
              className="text-gray-100 dark:text-gray-800"
            />
            
            {/* Role segments */}
            {roles.map((role, index) => {
              if (role.count === 0) return null;
              
              const segmentLength = (role.percentage / 100) * circumference;
              const segment = (
                <circle
                  key={role.role}
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke={role.color}
                  strokeWidth="30"
                  strokeDasharray={`${segmentLength} ${circumference}`}
                  strokeDashoffset={-currentOffset}
                  className="transition-all duration-500 hover:opacity-80"
                />
              );
              
              currentOffset += segmentLength;
              return segment;
            })}
          </svg>
          
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {stats.total}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Staff
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 w-full space-y-3">
          {roles.map((role) => (
            <div
              key={role.role}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${role.color}20` }}
                >
                  <role.icon className="w-5 h-5" style={{ color: role.color }} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {role.role}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {role.count} member{role.count !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {role.percentage.toFixed(1)}%
                </p>
                <div className="w-20 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${role.percentage}%`,
                      backgroundColor: role.color,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
