export type HeaderNotificationCategory = 'all' | 'wins' | 'alerts' | 'activity';

export type HeaderNotification = {
  id: number;
  title: string;
  description: string;
  time: string;
  type: 'success' | 'alert' | 'info';
  category: HeaderNotificationCategory;
  unread: boolean;
};

export const headerNotificationSeed: HeaderNotification[] = [
  {
    id: 1,
    title: 'WinaMatch result',
    description: 'You won 12 vs ThunderBolt. Funds added to wallet.',
    time: '5m ago',
    type: 'success',
    category: 'wins',
    unread: true,
  },
  {
    id: 2,
    title: 'Tournament reminder',
    description: 'Weekend Cash Cup check-in closes in 20 minutes.',
    time: '35m ago',
    type: 'alert',
    category: 'alerts',
    unread: true,
  },
  {
    id: 3,
    title: 'Friend request',
    description: 'Nova Titans invited you to their scrim lobby.',
    time: '1h ago',
    type: 'info',
    category: 'activity',
    unread: false,
  },
];