import type { LucideIcon } from 'lucide-react';

export type PlanId = 'free' | 'plus' | 'premium';

export type Currency = 'wcoins' | 'eur';

export interface PremiumPlan {
  id: PlanId;
  name: string;
  description: string;
  priceWCoins: number;
  priceEur: number;
  buttonText: string;
  buttonStyle: 'default' | 'outline' | 'gradient';
  icon: LucideIcon | null;
  iconColor?: string;
  popular?: boolean;
  features: string[];
  featureLabel: string;
}

export interface PremiumBenefit {
  icon: string | LucideIcon; // Can be icon name (string) or LucideIcon component
  label: string;
  description: string;
}

export interface PremiumStat {
  value: string;
  label: string;
  icon: string | LucideIcon; // Can be icon name (string) or LucideIcon component
}

export interface ComparisonFeature {
  category: string;
  features: {
    name: string;
    free: string | boolean;
    plus: string | boolean;
    premium: string | boolean;
  }[];
}

export interface PremiumDataState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}