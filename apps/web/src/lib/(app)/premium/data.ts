import { Crown, Gem, Zap, Shield, Award, Gift, Users, TrendingUp, Clock } from 'lucide-react';
import type { PremiumPlan, PremiumBenefit, PremiumStat, ComparisonFeature } from '@/types/premium';

export const mockPlans: PremiumPlan[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Play WinaMatch and Ranked. No cost, just skill.',
    priceWCoins: 0,
    priceEur: 0,
    buttonText: 'Get Started',
    buttonStyle: 'default',
    icon: null,
    features: [
      'Access to WinaMatch and Ranked',
      'Match confirmation up to 10 min',
      'Single match at a time',
      '10% tipping fees',
      'Standard withdrawals',
    ],
    featureLabel: 'With Free, get:',
  },
  {
    id: 'plus',
    name: 'Plus',
    description: 'Enjoy faster results and an exclusive badge.',
    priceWCoins: 3.85,
    priceEur: 2.99,
    buttonText: 'Get Plus',
    buttonStyle: 'outline',
    icon: Crown,
    iconColor: 'text-winalia-violet',
    features: [
      'Match confirmation up to 7 min',
      '5% tipping fees',
      'Exclusive badge',
      'Up to 3 matches at a time',
      'More flexibility when creating matches',
    ],
    featureLabel: 'With Plus, get:',
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Unlock ultimate rewards and prestige without limits.',
    priceWCoins: 9.99,
    priceEur: 7.49,
    buttonText: 'Get Premium',
    buttonStyle: 'gradient',
    icon: Gem,
    iconColor: 'text-winalia-rose',
    popular: true,
    features: [
      'Premium Battle Pass rewards',
      '24h withdrawals',
      'Match confirmation up to 3 min',
      '0% tipping fees',
      'Exclusive tournaments & giveaways',
    ],
    featureLabel: 'With Premium unlock:',
  },
];

export const mockBenefits: PremiumBenefit[] = [
  { icon: Zap, label: 'Faster Confirmations', description: 'Get matched quicker' },
  { icon: Shield, label: 'Lower Fees', description: 'Keep more earnings' },
  { icon: Award, label: 'Exclusive Badges', description: 'Stand out from crowd' },
  { icon: Gift, label: 'Premium Rewards', description: 'Access special items' },
];

export const mockStats: PremiumStat[] = [
  { value: '10K+', label: 'Premium Members', icon: Users },
  { value: '50K+', label: 'Saved in Fees', icon: TrendingUp },
  { value: '3 min', label: 'Avg. Confirmation', icon: Clock },
];

export const mockComparisonFeatures: ComparisonFeature[] = [
  {
    category: 'Match Features',
    features: [
      { name: 'Access to WinaMatch', free: true, plus: true, premium: true },
      { name: 'Access to Ranked', free: true, plus: true, premium: true },
      { name: 'Match confirmation time', free: '10 min', plus: '7 min', premium: '3 min' },
      { name: 'Concurrent matches', free: '1', plus: '3', premium: 'Unlimited' },
      { name: 'Match creation flexibility', free: false, plus: true, premium: true },
    ],
  },
  {
    category: 'Fees & Withdrawals',
    features: [
      { name: 'Tipping fees', free: '10%', plus: '5%', premium: '0%' },
      { name: 'Withdrawal speed', free: 'Standard', plus: 'Standard', premium: '24h' },
    ],
  },
  {
    category: 'Exclusive Features',
    features: [
      { name: 'Exclusive badge', free: false, plus: true, premium: true },
      { name: 'Premium Battle Pass', free: false, plus: false, premium: true },
      { name: 'Exclusive tournaments', free: false, plus: false, premium: true },
      { name: 'Exclusive giveaways', free: false, plus: false, premium: true },
    ],
  },
];