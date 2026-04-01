import type { StaffRole } from '@/types';

/**
 * Audit action types for tracking admin operations
 * Format: resource.action (e.g., 'user.ban', 'wallet.adjust')
 */
export type AuditAction =
  // User actions
  | 'user.view'
  | 'user.create'
  | 'user.update'
  | 'user.ban'
  | 'user.unban'
  | 'user.delete'
  | 'user.export'
  // Wallet actions
  | 'wallet.view'
  | 'wallet.adjust'
  | 'wallet.freeze'
  | 'wallet.unfreeze'
  // Transaction actions
  | 'transaction.view'
  | 'transaction.approve'
  | 'transaction.reject'
  | 'transaction.refund'
  // KYC actions
  | 'kyc.view'
  | 'kyc.approve'
  | 'kyc.reject'
  | 'kyc.request_info'
  // Dispute actions
  | 'dispute.view'
  | 'dispute.assign'
  | 'dispute.resolve'
  | 'dispute.escalate'
  // Staff actions
  | 'staff.view'
  | 'staff.create'
  | 'staff.update'
  | 'staff.delete'
  | 'staff.change_role'
  // Auth actions
  | 'auth.login'
  | 'auth.logout'
  | 'auth.login_failed'
  | 'auth.password_reset'
  // System actions
  | 'system.export'
  | 'system.import'
  | 'system.config_change'
  | 'system.backup';

/**
 * Resource types for audit logging
 */
export type AuditResourceType =
  | 'user'
  | 'wallet'
  | 'transaction'
  | 'kyc'
  | 'dispute'
  | 'staff'
  | 'auth'
  | 'system';

/**
 * Severity levels for audit events
 */
export type AuditSeverity = 'info' | 'warning' | 'critical';

/**
 * Status of the audited action
 */
export type AuditStatus = 'success' | 'failure';

/**
 * Metadata about the request context
 */
export interface AuditMetadata {
  ip: string;
  userAgent: string;
  sessionId: string;
  requestId: string;
  timestamp: Date;
  duration?: number; // Request duration in ms
}

/**
 * Changes made during the action
 */
export interface AuditChanges {
  before: Record<string, any>;
  after: Record<string, any>;
}

/**
 * Complete audit log entry
 */
export interface AuditLog {
  id: string;
  timestamp: Date;
  
  // Actor information
  userId: string;
  userEmail: string;
  userRole: StaffRole;
  
  // Action details
  action: AuditAction;
  resource: string; // Format: "type:id" (e.g., "user:123")
  resourceType: AuditResourceType;
  
  // Changes
  changes?: AuditChanges;
  
  // Context
  metadata: AuditMetadata;
  
  // Status
  severity: AuditSeverity;
  status: AuditStatus;
  errorMessage?: string;
  
  // Additional context
  description?: string;
}

/**
 * Input for creating an audit log
 */
export interface CreateAuditLogInput {
  action: AuditAction;
  resource: string;
  resourceType: AuditResourceType;
  changes?: AuditChanges;
  severity?: AuditSeverity;
  status?: AuditStatus;
  errorMessage?: string;
  description?: string;
}

/**
 * Query parameters for fetching audit logs
 */
export interface AuditLogQuery {
  userId?: string;
  action?: AuditAction;
  resourceType?: AuditResourceType;
  severity?: AuditSeverity;
  status?: AuditStatus;
  startDate?: Date;
  endDate?: Date;
  limit?: number;
  offset?: number;
}

/**
 * Audit log storage interface
 */
export interface AuditLogStorage {
  create(log: AuditLog): Promise<void>;
  query(params: AuditLogQuery): Promise<AuditLog[]>;
  count(params: AuditLogQuery): Promise<number>;
  archive(beforeDate: Date): Promise<number>; // Archive old logs to S3
}