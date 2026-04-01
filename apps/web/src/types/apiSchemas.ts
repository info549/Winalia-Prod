import { z } from 'zod';

import type {
  AchievementItem,
  CoreStat,
  QuickAccessCard,
  RecentMatch,
} from '@/data/(app)/mocks/dashboardMocks';

export interface DashboardResponse {
  recentMatches: RecentMatch[];
  achievements: AchievementItem[];
  coreStats: CoreStat[];
  quickAccessCards: QuickAccessCard[];
  userName: string;
}

const iconNameSchema = z.union([
  z.literal('Trophy'),
  z.literal('Gamepad2'),
  z.literal('BarChart2'),
  z.literal('TrendingUp'),
  z.literal('Zap'),
]);

const recentMatchSchema = z.object({
  id: z.number(),
  type: z.string(),
  category: z.enum(['cash', 'ranked']).optional().default('cash'),
  opponent: z.string(),
  result: z.union([z.literal('win'), z.literal('loss')]),
  reward: z.number(),
  date: z.string(),
});

const achievementSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  completed: z.boolean(),
  progress: z.number(),
  total: z.number(),
});

const coreStatSchema = z.object({
  label: z.string(),
  value: z.string(),
  delta: z.string(),
  helper: z.string(),
  progress: z.number(),
  iconName: iconNameSchema,
});

const quickAccessCardSchema = z.object({
  title: z.string(),
  href: z.string(),
  iconName: iconNameSchema,
  onlineCount: z.number(),
  glowClassName: z.string().optional(),
  iconWrapperClassName: z.string().optional(),
  iconHoverRotation: z.number().optional(),
  cardClassName: z.string().optional(),
});

export const dashboardSchema = z.object({
  recentMatches: z.array(recentMatchSchema),
  achievements: z.array(achievementSchema),
  coreStats: z.array(coreStatSchema),
  quickAccessCards: z.array(quickAccessCardSchema),
  userName: z.string().min(1),
});