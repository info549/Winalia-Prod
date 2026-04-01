import { 
  FileText, CheckCircle, XCircle, RotateCcw, Send, CalendarClock, GlobeLock, Archive, Star, Pin, CalendarX2,
  Bell, Shield, AlertTriangle, TrendingUp, Users, UserCheck, UserX, DollarSign, Wallet, CreditCard,
  MessageSquare, Gamepad2, ShoppingBag, Package, AlertCircle, Server, Database, Lock
} from "lucide-react";
import type { NotificationType, NotificationTypeConfig, NotificationCategory } from "@/types/notifications";

export const notificationTypeConfig: Record<NotificationType, NotificationTypeConfig> = {
  // System
  system_update: { icon: Bell, color: "bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400", label: "Update", category: 'system', defaultPriority: 'low' },
  system_maintenance: { icon: Server, color: "bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400", label: "Maintenance", category: 'system', defaultPriority: 'medium' },
  security_alert: { icon: Shield, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Security", category: 'system', defaultPriority: 'critical' },
  performance_warning: { icon: AlertTriangle, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Performance", category: 'system', defaultPriority: 'high' },
  backup_completed: { icon: Database, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Backup", category: 'system', defaultPriority: 'low' },
  backup_failed: { icon: Database, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Backup Failed", category: 'system', defaultPriority: 'critical' },
  
  // Users
  user_registered: { icon: Users, color: "bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400", label: "New User", category: 'users', defaultPriority: 'medium' },
  user_verified: { icon: UserCheck, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Verified", category: 'users', defaultPriority: 'low' },
  user_banned: { icon: UserX, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Banned", category: 'users', defaultPriority: 'medium' },
  user_suspended: { icon: UserX, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Suspended", category: 'users', defaultPriority: 'medium' },
  profile_update_review: { icon: Users, color: "bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400", label: "Profile Update", category: 'users', defaultPriority: 'low' },
  
  // Financial
  deposit_pending: { icon: Wallet, color: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400", label: "Deposit Pending", category: 'financial', defaultPriority: 'high' },
  deposit_approved: { icon: CheckCircle, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Deposit Approved", category: 'financial', defaultPriority: 'low' },
  deposit_rejected: { icon: XCircle, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Deposit Rejected", category: 'financial', defaultPriority: 'low' },
  withdrawal_requested: { icon: DollarSign, color: "bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400", label: "Withdrawal", category: 'financial', defaultPriority: 'high' },
  withdrawal_processed: { icon: CheckCircle, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Processed", category: 'financial', defaultPriority: 'low' },
  withdrawal_rejected: { icon: XCircle, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Rejected", category: 'financial', defaultPriority: 'low' },
  large_transaction_alert: { icon: TrendingUp, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Large Transaction", category: 'financial', defaultPriority: 'high' },
  payment_failed: { icon: CreditCard, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Payment Failed", category: 'financial', defaultPriority: 'medium' },
  
  // KYC
  kyc_submitted: { icon: UserCheck, color: "bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400", label: "KYC Submitted", category: 'kyc', defaultPriority: 'high' },
  kyc_approved: { icon: CheckCircle, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "KYC Approved", category: 'kyc', defaultPriority: 'low' },
  kyc_rejected: { icon: XCircle, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "KYC Rejected", category: 'kyc', defaultPriority: 'low' },
  kyc_document_expiring: { icon: AlertCircle, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Expiring", category: 'kyc', defaultPriority: 'medium' },
  kyc_reverification_required: { icon: RotateCcw, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Reverification", category: 'kyc', defaultPriority: 'high' },
  
  // Support
  ticket_created: { icon: MessageSquare, color: "bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400", label: "New Ticket", category: 'support', defaultPriority: 'medium' },
  ticket_high_priority: { icon: AlertTriangle, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "High Priority", category: 'support', defaultPriority: 'high' },
  ticket_response_required: { icon: MessageSquare, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Response Needed", category: 'support', defaultPriority: 'medium' },
  ticket_resolved: { icon: CheckCircle, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Resolved", category: 'support', defaultPriority: 'low' },
  
  // Disputes
  dispute_filed: { icon: AlertTriangle, color: "bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400", label: "Dispute Filed", category: 'support', defaultPriority: 'high' },
  dispute_escalated: { icon: TrendingUp, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Escalated", category: 'support', defaultPriority: 'high' },
  dispute_resolved: { icon: CheckCircle, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Resolved", category: 'support', defaultPriority: 'low' },
  
  // Gaming
  match_disputed: { icon: Gamepad2, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Match Disputed", category: 'gaming', defaultPriority: 'medium' },
  match_verified: { icon: CheckCircle, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Verified", category: 'gaming', defaultPriority: 'low' },
  suspicious_match: { icon: Shield, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Suspicious", category: 'gaming', defaultPriority: 'high' },
  tournament_milestone: { icon: Star, color: "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400", label: "Milestone", category: 'gaming', defaultPriority: 'low' },
  
  // Shop
  order_placed: { icon: ShoppingBag, color: "bg-pink-100 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400", label: "New Order", category: 'shop', defaultPriority: 'medium' },
  order_shipped: { icon: Package, color: "bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400", label: "Shipped", category: 'shop', defaultPriority: 'low' },
  order_cancelled: { icon: XCircle, color: "bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400", label: "Cancelled", category: 'shop', defaultPriority: 'low' },
  inventory_low: { icon: AlertCircle, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Low Stock", category: 'shop', defaultPriority: 'medium' },
  
  // Blog
  article_submitted: { icon: Send, color: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400", label: "Submitted", category: 'blog', defaultPriority: 'low' },
  article_approved: { icon: CheckCircle, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Approved", category: 'blog', defaultPriority: 'low' },
  article_rejected: { icon: XCircle, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Rejected", category: 'blog', defaultPriority: 'low' },
  article_revision_requested: { icon: RotateCcw, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Revision", category: 'blog', defaultPriority: 'low' },
  article_published: { icon: FileText, color: "bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400", label: "Published", category: 'blog', defaultPriority: 'low' },
  article_scheduled: { icon: CalendarClock, color: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400", label: "Scheduled", category: 'blog', defaultPriority: 'low' },
  article_unpublished: { icon: GlobeLock, color: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400", label: "Unpublished", category: 'blog', defaultPriority: 'low' },
  article_archived: { icon: Archive, color: "bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400", label: "Archived", category: 'blog', defaultPriority: 'low' },
  article_featured: { icon: Star, color: "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400", label: "Featured", category: 'blog', defaultPriority: 'low' },
  article_pinned: { icon: Pin, color: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400", label: "Pinned", category: 'blog', defaultPriority: 'low' },
  article_schedule_cancelled: { icon: CalendarX2, color: "bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400", label: "Cancelled", category: 'blog', defaultPriority: 'low' },
};

export const categoryConfig: Record<NotificationCategory, { label: string; icon: typeof Bell; color: string }> = {
  system: { label: 'System', icon: Server, color: 'bg-gray-100 dark:bg-gray-500/20 text-gray-600 dark:text-gray-400' },
  users: { label: 'Users', icon: Users, color: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400' },
  financial: { label: 'Financial', icon: DollarSign, color: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400' },
  kyc: { label: 'KYC', icon: UserCheck, color: 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400' },
  support: { label: 'Support', icon: MessageSquare, color: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400' },
  gaming: { label: 'Gaming', icon: Gamepad2, color: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400' },
  shop: { label: 'Shop', icon: ShoppingBag, color: 'bg-pink-100 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400' },
  blog: { label: 'Blog', icon: FileText, color: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400' },
};

export function timeAgo(d: string): string {
  const m = Math.floor((Date.now() - new Date(d).getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export function getNotificationLink(type: NotificationType, metadata?: any): string {
  // System
  if (type.startsWith('system_') || type.startsWith('backup_')) return '/settings';
  if (type === 'security_alert') return '/audit';
  
  // Users
  if (type.startsWith('user_')) return '/users';
  
  // Financial
  if (type.startsWith('deposit_')) return '/deposits';
  if (type.startsWith('withdrawal_')) return '/withdrawals';
  if (type === 'large_transaction_alert' || type === 'payment_failed') return '/wallets';
  
  // KYC
  if (type.startsWith('kyc_')) return '/kyc';
  
  // Support & Disputes
  if (type.startsWith('ticket_') || type.startsWith('dispute_')) return '/support';
  
  // Gaming
  if (type.startsWith('match_') || type.startsWith('tournament_') || type === 'suspicious_match') return '/matches';
  
  // Shop
  if (type.startsWith('order_') || type === 'inventory_low') return '/shop';
  
  // Blog
  if (type === 'article_submitted' || type === 'article_revision_requested') return '/blog/review';
  if (type.startsWith('article_')) return '/blog';
  
  return '/';
}
