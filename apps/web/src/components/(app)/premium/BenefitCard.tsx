import { motion } from 'framer-motion';
import type { PremiumBenefit } from '@/types/premium';

// Icon mapping from string names to Lucide components
import {
  User,
  Target,
  HelpCircle,
  BarChart3,
  Infinity,
  Zap,
  TrendingUp,
  Headphones,
  Image,
  Plus,
  Crown,
  Trophy,
  Clock,
  Star,
} from 'lucide-react';

const iconMap: Record<string, any> = {
  'User': User,
  'Target': Target,
  'HelpCircle': HelpCircle,
  'BarChart3': BarChart3,
  'Infinity': Infinity,
  'Zap': Zap,
  'TrendingUp': TrendingUp,
  'Headphones': Headphones,
  'Image': Image,
  'Plus': Plus,
  'Crown': Crown,
  'Trophy': Trophy,
  'Clock': Clock,
  'Star': Star,
};

interface BenefitCardProps {
  benefit: PremiumBenefit;
  index: number;
}

export function BenefitCard({ benefit, index }: BenefitCardProps) {
  // Map icon name to actual Lucide component
  const IconComponent = typeof benefit.icon === 'string' 
    ? iconMap[benefit.icon] || User 
    : benefit.icon || User;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="rounded-xl border border-gray-200 bg-white p-4 text-center dark:border-white/5 dark:bg-white/[0.02]"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet/20 to-winalia-rose/20">
        <IconComponent className="h-6 w-6 text-winalia-violet" />
      </div>
      <h4 className="mt-3 font-semibold text-gray-900 dark:text-white text-sm">{benefit.label}</h4>
      <p className="mt-1 text-xs text-gray-600 dark:text-white/50">{benefit.description}</p>
    </motion.div>
  );
}