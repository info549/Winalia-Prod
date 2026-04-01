import React from 'react';
import { TrendingUp, Users, DollarSign, Gamepad2 } from 'lucide-react';

interface Insight {
  label: string;
  items: { name: string; value: string; percentage: number }[];
  icon: React.ElementType;
  color: string;
}

const insights: Insight[] = [
  {
    label: 'Top Performing Games',
    icon: Gamepad2,
    color: 'text-brand-600 dark:text-brand-400',
    items: [
      { name: 'CS:GO', value: '$12,450', percentage: 35 },
      { name: 'Valorant', value: '$8,320', percentage: 23 },
      { name: 'League of Legends', value: '$6,890', percentage: 19 },
      { name: 'Dota 2', value: '$5,240', percentage: 15 },
      { name: 'Others', value: '$2,900', percentage: 8 },
    ],
  },
  {
    label: 'Most Active Users',
    icon: Users,
    color: 'text-blue-600 dark:text-blue-400',
    items: [
      { name: '@player_one', value: '45 matches', percentage: 100 },
      { name: '@gamer_pro', value: '38 matches', percentage: 84 },
      { name: '@esports_king', value: '32 matches', percentage: 71 },
      { name: '@competitive_ace', value: '28 matches', percentage: 62 },
      { name: '@winalia_champ', value: '25 matches', percentage: 56 },
    ],
  },
  {
    label: 'Revenue by Method',
    icon: DollarSign,
    color: 'text-success-600 dark:text-success-400',
    items: [
      { name: 'Credit Card', value: '$18,500', percentage: 42 },
      { name: 'PayPal', value: '$14,200', percentage: 32 },
      { name: 'Crypto', value: '$8,900', percentage: 20 },
      { name: 'Bank Transfer', value: '$2,400', percentage: 6 },
    ],
  },
];

export function QuickInsightsPanel() {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-5">Quick Insights</h3>
      
      <div className="space-y-6">
        {insights.map((insight) => {
          const Icon = insight.icon;
          return (
            <div key={insight.label}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${insight.color}`} />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                  {insight.label}
                </h4>
              </div>
              <div className="space-y-2.5">
                {insight.items.map((item, index) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-gray-600 dark:text-gray-400 truncate">
                        {item.name}
                      </span>
                      <span className="text-xs font-bold text-gray-900 dark:text-white ml-2">
                        {item.value}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          index === 0
                            ? 'bg-brand-500'
                            : index === 1
                            ? 'bg-brand-400'
                            : 'bg-gray-400 dark:bg-gray-500'
                        }`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
