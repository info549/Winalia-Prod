import React from 'react';
import Link from 'next/link';
import { FileText, Eye, Clock, CheckCircle, PenTool } from 'lucide-react';
import { MyArticlesWidget } from './journalist/MyArticlesWidget';
import { ArticleStatsWidget } from './journalist/ArticleStatsWidget';
import { WritingStatsCard } from './journalist/WritingStatsCard';

export function JournalistDashboard() {
  return (
    <div className="space-y-6 fade-in">
      {/* Welcome Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Journalist <span className="gradient-text">Dashboard</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Create and manage your articles
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Journalist</span>
          </div>
          <Link
            href="/blog/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            <PenTool className="w-4 h-4" />
            New Article
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <WritingStatsCard
          label="Published"
          value="24"
          description="Total articles"
          icon={CheckCircle}
          variant="success"
        />
        <WritingStatsCard
          label="In Review"
          value="3"
          description="Pending approval"
          icon={Clock}
          variant="warning"
        />
        <WritingStatsCard
          label="Drafts"
          value="7"
          description="Work in progress"
          icon={FileText}
          variant="blue"
        />
        <WritingStatsCard
          label="Total Views"
          value="12.4k"
          description="All time"
          icon={Eye}
          variant="brand"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MyArticlesWidget />
        <ArticleStatsWidget />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              href="/blog/new"
              className="flex items-center gap-3 p-3 rounded-lg bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/30 transition-colors border border-brand-200 dark:border-brand-800"
            >
              <PenTool className="w-5 h-5" />
              <span className="font-medium">Create New Article</span>
            </Link>
            <Link
              href="/blog/my?status=draft"
              className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors border border-blue-200 dark:border-blue-800"
            >
              <FileText className="w-5 h-5" />
              <span className="font-medium">View Drafts</span>
            </Link>
            <Link
              href="/blog/my?status=pending"
              className="flex items-center gap-3 p-3 rounded-lg bg-warning-50 dark:bg-warning-900/20 text-warning-600 dark:text-warning-400 hover:bg-warning-100 dark:hover:bg-warning-900/30 transition-colors border border-warning-200 dark:border-warning-800"
            >
              <Clock className="w-5 h-5" />
              <span className="font-medium">Check Review Status</span>
            </Link>
          </div>
        </div>

        {/* Writing Stats */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Writing Activity</h3>
          <div className="space-y-4">
            {/* This Month */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">This Month</span>
                <span className="text-sm font-bold text-brand-600 dark:text-brand-400">8 articles</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-brand-500 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">80% of monthly goal (10 articles)</p>
            </div>

            {/* Recent Feedback */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Recent Feedback</h4>
              <div className="space-y-2">
                {[
                  { article: 'Top 10 Strategies for Winning', feedback: 'Great insights! Well researched.', type: 'positive' },
                  { article: 'Tournament Schedule - March', feedback: 'Please add more details about prizes.', type: 'neutral' },
                ].map((item, index) => (
                  <div key={index} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                    <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">{item.article}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{item.feedback}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20 p-4">
        <p className="text-sm text-purple-900 dark:text-purple-300">
          <strong>Journalist Permissions:</strong> You can create and edit your own articles. 
          Articles must be submitted for review before publication. Contact an admin if you need help.
        </p>
      </div>
    </div>
  );
}
