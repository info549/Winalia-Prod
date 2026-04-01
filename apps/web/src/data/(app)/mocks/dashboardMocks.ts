export type RecentMatch = {
  id: number;
  type: string;
  category: 'cash' | 'ranked';
  opponent: string;
  result: 'win' | 'loss';
  reward: number;
  date: string;
};

export type AchievementItem = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  progress: number;
  total: number;
};

type IconName = 'Trophy' | 'Gamepad2' | 'BarChart2' | 'TrendingUp' | 'Zap';

export type CoreStat = {
  label: string;
  value: string;
  delta: string;
  helper: string;
  progress: number;
  iconName: IconName;
  sparklineData?: number[];
};

export type QuickAccessCard = {
  title: string;
  href: string;
  iconName: IconName;
  onlineCount: number;
  glowClassName?: string;
  iconWrapperClassName?: string;
  iconHoverRotation?: number;
  cardClassName?: string;
};

export const recentMatches: RecentMatch[] = [
  {
    id: 1,
    type: '1v1 Realistic',
    category: 'cash',
    opponent: 'NightHawk',
    result: 'win',
    reward: 5.4,
    date: '2h ago',
  },
  {
    id: 2,
    type: 'Ranked Arena • Division II',
    category: 'ranked',
    opponent: 'VortexKing & PixelWarrior',
    result: 'loss',
    reward: 17,
    date: '5h ago',
  },
  {
    id: 3,
    type: '2v2 Boxfight',
    category: 'cash',
    opponent: 'ThunderBolt',
    result: 'win',
    reward: 3.6,
    date: 'Yesterday',
  },
  {
    id: 4,
    type: 'Ranked Ladder • Elite',
    category: 'ranked',
    opponent: 'Omega Squad',
    result: 'loss',
    reward: 22,
    date: '2 days ago',
  },
  {
    id: 5,
    type: '2v2 Kill Race',
    category: 'cash',
    opponent: 'Frost & Blaze',
    result: 'win',
    reward: 4.2,
    date: '3 days ago',
  },
  {
    id: 6,
    type: 'Ranked Arena • Champion',
    category: 'ranked',
    opponent: 'SilentStorm',
    result: 'win',
    reward: 28,
    date: '4 days ago',
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 1,
    title: 'First Victory',
    description: 'Win your first match',
    completed: true,
    progress: 1,
    total: 1,
  },
  {
    id: 2,
    title: 'Cash Master',
    description: 'Win 50 WinaMatch games',
    completed: false,
    progress: 23,
    total: 50,
  },
  {
    id: 3,
    title: 'Tournament Champion',
    description: 'Win a tournament',
    completed: false,
    progress: 0,
    total: 1,
  },
];

export const coreStats: CoreStat[] = [
  {
    label: 'Win rate',
    value: '67%',
    delta: '+4%',
    helper: 'vs last week',
    progress: 67,
    iconName: 'Trophy',
    sparklineData: [63, 64, 62, 65, 66, 64, 67, 68, 66, 67, 68, 67],
  },
  {
    label: 'Matches played',
    value: '124',
    delta: '+18',
    helper: 'monthly total',
    progress: 82,
    iconName: 'Gamepad2',
    sparklineData: [95, 98, 102, 106, 108, 110, 112, 115, 118, 120, 122, 124],
  },
  {
    label: 'Total Earnings',
    value: '4.8',
    delta: '+0.6',
    helper: 'this period',
    progress: 55,
    iconName: 'BarChart2',
    sparklineData: [3.8, 4.0, 4.1, 4.2, 4.3, 4.2, 4.4, 4.5, 4.6, 4.7, 4.8, 4.8],
  },
  {
    label: 'Rank progress',
    value: 'Gold II',
    delta: '+240 pts',
    helper: 'toward Gold III',
    progress: 44,
    iconName: 'TrendingUp',
    sparklineData: [1850, 1920, 1880, 1950, 2020, 2010, 2080, 2150, 2100, 2180, 2240, 2290],
  },
];

export const quickAccessCards: QuickAccessCard[] = [
  {
    title: 'WinaMatch',
    href: '/winamatch',
    iconName: 'Zap',
    onlineCount: 124,
    glowClassName: 'bg-amber-500/10',
    iconWrapperClassName: 'bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-500/30',
    iconHoverRotation: 10,
    cardClassName: 'dark:from-[#161c33] dark:to-[#0e1325]',
  },
  {
    title: 'Ranked',
    href: '/ranked',
    iconName: 'Trophy',
    onlineCount: 212,
    glowClassName: 'bg-winalia-violet/15',
    iconWrapperClassName: 'bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-lg shadow-winalia-violet/30',
    iconHoverRotation: -10,
    cardClassName: 'dark:from-[#1b1331] dark:to-[#0f0b21]',
  },
];