import React from 'react';
import { Gamepad2, AlertTriangle, CheckCircle, MessageSquare } from 'lucide-react';
import { ActiveMatchesWidget } from './moderator/ActiveMatchesWidget';
import { DisputeQueueWidget } from './moderator/DisputeQueueWidget';
import { ModeratorStatsCard } from './moderator/ModeratorStatsCard';
import { QuickMatchActions } from './moderator/QuickMatchActions';

export function ModeratorDashboard() {
  return (
    <div className="space-y-6 fade-in">
      {/* Welcome Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Moderator <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Monitor matches and resolve disputes
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
          <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Moderator</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ModeratorStatsCard
          label="Active Matches"
          value="12"
          description="Currently in progress"
          icon={Gamepad2}
          variant="brand"
          trend={{ value: 8.5, isPositive: true }}
        />
        <ModeratorStatsCard
          label="Open Disputes"
          value="5"
          description="Awaiting review"
          icon={AlertTriangle}
          variant="warning"
        />
        <ModeratorStatsCard
          label="Resolved Today"
          value="18"
          description="Disputes closed"
          icon={CheckCircle}
          variant="success"
          trend={{ value: 12.3, isPositive: true }}
        />
        <ModeratorStatsCard
          label="Chat Messages"
          value="1.2k"
          description="Monitored today"
          icon={MessageSquare}
          variant="blue"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActiveMatchesWidget />
        <DisputeQueueWidget />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <QuickMatchActions />
        
        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'Reviewed dispute', match: 'Match #M123', time: '5m ago', type: 'dispute' },
              { action: 'Monitored chat', match: 'Match #M124', time: '12m ago', type: 'chat' },
              { action: 'Resolved dispute', match: 'Match #M122', time: '25m ago', type: 'resolved' },
              { action: 'Joined match chat', match: 'Match #M125', time: '35m ago', type: 'chat' },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activity.type === 'dispute' ? 'bg-warning-100 dark:bg-warning-500/20' :
                    activity.type === 'resolved' ? 'bg-success-100 dark:bg-success-500/20' :
                    'bg-blue-100 dark:bg-blue-500/20'
                  }`}>
                    {activity.type === 'dispute' && <AlertTriangle className="w-4 h-4 text-warning-600 dark:text-warning-400" />}
                    {activity.type === 'resolved' && <CheckCircle className="w-4 h-4 text-success-600 dark:text-success-400" />}
                    {activity.type === 'chat' && <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.match}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 p-4">
        <p className="text-sm text-blue-900 dark:text-blue-300">
          <strong>Moderator Permissions:</strong> You can view matches, interact in chat, and help resolve disputes. 
          For match decisions (win/loss assignments), please contact an admin.
        </p>
      </div>
    </div>
  );
}
