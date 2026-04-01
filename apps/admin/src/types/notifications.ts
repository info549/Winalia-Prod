import type { LucideIcon } from 'lucide-react';

export type NotificationCategory = 
  | 'system'
  | 'users'
  | 'financial'
  | 'kyc'
  | 'support'
  | 'gaming'
  | 'shop'
  | 'blog';

export type NotificationPriority = 'critical' | 'high' | 'medium' | 'low';

export type NotificationType =
  // System
  | 'system_update'
  | 'system_maintenance'
  | 'security_alert'
  | 'performance_warning'
  | 'backup_completed'
  | 'backup_failed'
  // Users
  | 'user_registered'
  | 'user_verified'
  | 'user_banned'
  | 'user_suspended'
  | 'profile_update_review'
  // Financial
  | 'deposit_pending'
  | 'deposit_approved'
  | 'deposit_rejected'
  | 'withdrawal_requested'
  | 'withdrawal_processed'
  | 'withdrawal_rejected'
  | 'large_transaction_alert'
  | 'payment_failed'
  // KYC
  | 'kyc_submitted'
  | 'kyc_approved'
  | 'kyc_rejected'
  | 'kyc_document_expiring'
  | 'kyc_reverification_required'
  // Support
  | 'ticket_created'
  | 'ticket_high_priority'
  | 'ticket_response_required'
  | 'ticket_resolved'
  // Disputes
  | 'dispute_filed'
  | 'dispute_escalated'
  | 'dispute_resolved'
  // Gaming
  | 'match_disputed'
  | 'match_verified'
  | 'suspicious_match'
  | 'tournament_milestone'
  // Shop
  | 'order_placed'
  | 'order_shipped'
  | 'order_cancelled'
  | 'inventory_low'
  // Blog (existing)
  | 'article_submitted'
  | 'article_approved'
  | 'article_rejected'
  | 'article_revision_requested'
  | 'article_published'
  | 'article_scheduled'
  | 'article_unpublished'
  | 'article_archived'
  | 'article_featured'
  | 'article_pinned'
  | 'article_schedule_cancelled';

export interface NotificationAction {
  label: string;
  type: 'approve' | 'reject' | 'view' | 'reply' | 'investigate' | 'resolve' | 'custom';
  variant: 'primary' | 'success' | 'error' | 'secondary';
  onClick: () => void;
}

export interface Notification {
  id: string;
  type: NotificationType;
  category: NotificationCategory;
  title: string;
  message: string;
  priority: NotificationPriority;
  isRead: boolean;
  createdAt: string;
  metadata?: {
    userId?: string;
    userName?: string;
    transactionId?: string;
    amount?: number;
    ticketId?: string;
    matchId?: string;
    orderId?: string;
    kycId?: string;
    disputeId?: string;
    [key: string]: any;
  };
  actions?: NotificationAction[];
}

export interface NotificationTypeConfig {
  icon: LucideIcon;
  color: string;
  label: string;
  category: NotificationCategory;
  defaultPriority: NotificationPriority;
}