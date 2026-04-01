import {
  LayoutDashboard,
  Users,
  Coins,
  Wallet,
  ShieldCheck,
  Gamepad2,
  AlertTriangle,
  DollarSign,
  UserCog,
  MessageSquare,
  Settings,
  ShoppingBag,
  Newspaper,
  LucideIcon,
  TrendingUp,
  ClipboardList,
  Trophy,
} from 'lucide-react';
import { adminRoutes } from './routes';

import { StaffRole } from '@/types';

export interface MenuItem {
  name: string;
  icon: LucideIcon;
  path?: string;
  subItems?: SubMenuItem[];
  requiredRoles?: StaffRole[];
}

export interface SubMenuItem {
  name: string;
  path: string;
  pro?: boolean;
  new?: boolean;
  requiredRoles?: StaffRole[];
}

export const mainMenuItems: MenuItem[] = [
  {
    icon: LayoutDashboard,
    name: 'Dashboard',
    path: adminRoutes.dashboard,
    requiredRoles: ['management', 'admin', 'moderator', 'journalist'],
  },
  {
    icon: Users,
    name: 'Users',
    path: adminRoutes.users,
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: TrendingUp,
    name: 'Affiliates',
    path: '/affiliates',
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: Coins,
    name: 'Wallets',
    path: adminRoutes.wallets,
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: Wallet,
    name: 'Transactions',
    requiredRoles: ['management', 'admin'],
    subItems: [
      { name: 'Deposits', path: adminRoutes.deposits, pro: false, requiredRoles: ['management', 'admin'] },
      { name: 'Withdrawals', path: adminRoutes.withdrawals, pro: false, requiredRoles: ['management', 'admin'] },
    ],
  },
  {
    icon: ShieldCheck,
    name: 'KYC Verification',
    path: adminRoutes.kyc,
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: Gamepad2,
    name: 'Matches',
    path: adminRoutes.matches,
    requiredRoles: ['management', 'admin', 'moderator'],
  },
  {
    icon: AlertTriangle,
    name: 'Disputes',
    path: adminRoutes.disputes,
    requiredRoles: ['management', 'admin', 'moderator'],
  },
  {
    icon: ShoppingBag,
    name: 'Shop',
    path: adminRoutes.shop,
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: Trophy,
    name: 'Battle Pass',
    path: '/battle-pass',
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: DollarSign,
    name: 'Profits',
    path: adminRoutes.profits,
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: Newspaper,
    name: 'Blog',
    requiredRoles: ['management', 'admin', 'journalist'],
    subItems: [
      { name: 'Articles', path: adminRoutes.blog, requiredRoles: ['management', 'admin', 'journalist'] },
      { name: 'Dashboard', path: adminRoutes.blogDashboard, requiredRoles: ['management', 'admin', 'journalist'] },
      { name: 'My Articles', path: adminRoutes.blogMy, requiredRoles: ['management', 'admin', 'journalist'] },
      { name: 'Review Queue', path: adminRoutes.blogReview, new: true, requiredRoles: ['management', 'admin'] },
      { name: 'Audit Log', path: adminRoutes.blogAudit, requiredRoles: ['management', 'admin'] },
    ],
  },
];

export const othersMenuItems: MenuItem[] = [
  {
    icon: ClipboardList,
    name: 'Admin Audit',
    path: '/audit',
    requiredRoles: ['management'],
  },
  {
    icon: UserCog,
    name: 'Staff Team',
    path: adminRoutes.staff,
    requiredRoles: ['management'],
  },
  {
    icon: MessageSquare,
    name: 'Support',
    path: adminRoutes.support,
    requiredRoles: ['management', 'admin'],
  },
  {
    icon: Settings,
    name: 'Settings',
    path: adminRoutes.settings,
    requiredRoles: ['management', 'admin', 'moderator', 'journalist'],
  },
];