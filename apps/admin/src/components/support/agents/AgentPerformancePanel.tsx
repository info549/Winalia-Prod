"use client";

import React from 'react';
import { User, Clock, CheckCircle2, Star, TrendingUp, Activity } from 'lucide-react';

interface AgentMetrics {
  agentId: string;
  agentName: string;
  assignedTickets: number;
  resolvedTickets: number;
  avgResponseTime: number;
  avgResolutionTime: number;
  satisfactionScore: number;
  activeTickets: number;
  status: 'online' | 'offline' | 'busy';
}

interface AgentPerformancePanelProps {
  agents?: AgentMetrics[];
}

export default function AgentPerformancePanel({ agents }: AgentPerformancePanelProps) {
  const defaultAgents: AgentMetrics[] = [
    {
      agentId: '1',
      agentName: 'John Doe',
      assignedTickets: 24,
      resolvedTickets: 18,
      avgResponseTime: 12,
      avgResolutionTime: 3.5,
      satisfactionScore: 4.8,
      activeTickets: 6,
      status: 'online',
    },
    {
      agentId: '2',
      agentName: 'Jane Smith',
      assignedTickets: 31,
      resolvedTickets: 28,
      avgResponseTime: 8,
      avgResolutionTime: 2.8,
      satisfactionScore: 4.9,
      activeTickets: 3,
      status: 'online',
    },
    {
      agentId: '3',
      agentName: 'Bob Wilson',
      assignedTickets: 19,
      resolvedTickets: 15,
      avgResponseTime: 15,
      avgResolutionTime: 4.2,
      satisfactionScore: 4.6,
      activeTickets: 4,
      status: 'busy',
    },
  ];

  const agentData = agents || defaultAgents;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-success-500';
      case 'busy':
        return 'bg-warning-500';
      case 'offline':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Agent Performance
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Individual agent metrics and status
        </p>
      </div>

      <div className="space-y-4">
        {agentData.map((agent) => {
          const resolutionRate = agent.assignedTickets > 0 
            ? Math.round((agent.resolvedTickets / agent.assignedTickets) * 100) 
            : 0;

          return (
            <div
              key={agent.agentId}
              className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {agent.agentName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800 ${getStatusColor(agent.status)}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                      {agent.agentName}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                      {agent.status}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">{agent.satisfactionScore}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Rating</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="text-center p-2 rounded-lg bg-white dark:bg-gray-900">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Activity className="w-3 h-3 text-brand-600 dark:text-brand-400" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">Active</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {agent.activeTickets}
                  </p>
                </div>

                <div className="text-center p-2 rounded-lg bg-white dark:bg-gray-900">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CheckCircle2 className="w-3 h-3 text-success-600 dark:text-success-400" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">Resolved</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {agent.resolvedTickets}
                  </p>
                </div>

                <div className="text-center p-2 rounded-lg bg-white dark:bg-gray-900">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">Response</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {agent.avgResponseTime}m
                  </p>
                </div>

                <div className="text-center p-2 rounded-lg bg-white dark:bg-gray-900">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <TrendingUp className="w-3 h-3 text-orange-600 dark:text-orange-400" />
                    <p className="text-xs text-gray-500 dark:text-gray-400">Rate</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {resolutionRate}%
                  </p>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <span>Resolution Progress</span>
                  <span>{agent.resolvedTickets}/{agent.assignedTickets}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-brand-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${resolutionRate}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
