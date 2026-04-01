import { motion } from 'framer-motion';
import { BarChart3, DollarSign, TrendingUp, Users, type LucideIcon } from 'lucide-react';
import WCoinIcon from '@/components/shared/WCoinIcon';

interface AffiliateStats {
  totalClicks: number;
  signups: number;
  conversions: number;
  totalEarned: number;
}

interface AffiliateStatsGridProps {
  stats: AffiliateStats;
}

export function AffiliateStatsGrid({ stats }: AffiliateStatsGridProps) {
  const statItems: { label: string; value: string | number; icon: LucideIcon; iconColor: string; iconBg: string; showCoin?: boolean }[] = [
    { label: 'Clicks', value: stats.totalClicks.toLocaleString(), icon: BarChart3, iconColor: 'text-blue-500', iconBg: 'bg-blue-500/10' },
    { label: 'Signups', value: stats.signups, icon: Users, iconColor: 'text-purple-500', iconBg: 'bg-purple-500/10' },
    { label: 'Conversions', value: stats.conversions, icon: TrendingUp, iconColor: 'text-emerald-500', iconBg: 'bg-emerald-500/10' },
    { label: 'Total Earned', value: stats.totalEarned, icon: DollarSign, iconColor: 'text-amber-500', iconBg: 'bg-amber-500/10', showCoin: true },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {statItems.map((stat) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]"
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${stat.iconBg}`}>
              <Icon className={`h-5 w-5 ${stat.iconColor}`} />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{stat.showCoin ? <span className="inline-flex items-center gap-1">{stat.value}<WCoinIcon size={20} /></span> : stat.value}</p>
              <p className="text-xs text-gray-600 dark:text-white/60">{stat.label}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}