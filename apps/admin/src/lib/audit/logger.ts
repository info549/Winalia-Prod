import { v4 as uuidv4 } from 'uuid';
import type {
  AuditLog,
  CreateAuditLogInput,
  AuditMetadata,
  AuditSeverity,
  AuditStatus,
} from './types';
import type { StaffRole } from '@/types';

/**
 * Audit logger service for tracking admin actions
 * Implements centralized logging for compliance and security
 */
class AuditLogger {
  private storage: AuditLog[] = []; // In-memory storage (replace with DB)

  /**
   * Create an audit log entry
   */
  async log(
    input: CreateAuditLogInput,
    context: {
      userId: string;
      userEmail: string;
      userRole: StaffRole;
      metadata: Partial<AuditMetadata>;
    }
  ): Promise<AuditLog> {
    const log: AuditLog = {
      id: uuidv4(),
      timestamp: new Date(),
      
      // Actor
      userId: context.userId,
      userEmail: context.userEmail,
      userRole: context.userRole,
      
      // Action
      action: input.action,
      resource: input.resource,
      resourceType: input.resourceType,
      
      // Changes
      changes: input.changes,
      
      // Context
      metadata: {
        ip: context.metadata.ip || 'unknown',
        userAgent: context.metadata.userAgent || 'unknown',
        sessionId: context.metadata.sessionId || 'unknown',
        requestId: context.metadata.requestId || uuidv4(),
        timestamp: new Date(),
        duration: context.metadata.duration,
      },
      
      // Status
      severity: input.severity || this.determineSeverity(input.action),
      status: input.status || 'success',
      errorMessage: input.errorMessage,
      description: input.description,
    };

    // Store the log (in production, this would go to PostgreSQL)
    await this.storeLog(log);

    // Log to console for development
    if (process.env.NODE_ENV === 'development') {
      console.log('[AUDIT]', {
        action: log.action,
        user: log.userEmail,
        resource: log.resource,
        status: log.status,
      });
    }

    return log;
  }

  /**
   * Log a successful action
   */
  async logSuccess(
    input: Omit<CreateAuditLogInput, 'status'>,
    context: {
      userId: string;
      userEmail: string;
      userRole: StaffRole;
      metadata: Partial<AuditMetadata>;
    }
  ): Promise<AuditLog> {
    return this.log({ ...input, status: 'success' }, context);
  }

  /**
   * Log a failed action
   */
  async logFailure(
    input: Omit<CreateAuditLogInput, 'status'>,
    context: {
      userId: string;
      userEmail: string;
      userRole: StaffRole;
      metadata: Partial<AuditMetadata>;
    },
    error: Error
  ): Promise<AuditLog> {
    return this.log(
      {
        ...input,
        status: 'failure',
        errorMessage: error.message,
      },
      context
    );
  }

  /**
   * Determine severity based on action type
   */
  private determineSeverity(action: string): AuditSeverity {
    // Critical actions
    if (
      action.includes('delete') ||
      action.includes('ban') ||
      action.includes('change_role') ||
      action.includes('adjust')
    ) {
      return 'critical';
    }

    // Warning actions
    if (
      action.includes('update') ||
      action.includes('approve') ||
      action.includes('reject')
    ) {
      return 'warning';
    }

    // Info actions (view, list, etc.)
    return 'info';
  }

  /**
   * Store log entry (placeholder for database integration)
   */
  private async storeLog(log: AuditLog): Promise<void> {
    // TODO: Replace with PostgreSQL insert
    this.storage.push(log);

    // In production, also archive to S3 if older than 90 days
    // await this.archiveIfNeeded(log);
  }

  /**
   * Query audit logs (placeholder for database queries)
   */
  async query(params: {
    userId?: string;
    action?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
  }): Promise<AuditLog[]> {
    // TODO: Replace with PostgreSQL query
    let results = [...this.storage];

    if (params.userId) {
      results = results.filter((log) => log.userId === params.userId);
    }

    if (params.action) {
      results = results.filter((log) => log.action === params.action);
    }

    if (params.startDate) {
      results = results.filter((log) => log.timestamp >= params.startDate!);
    }

    if (params.endDate) {
      results = results.filter((log) => log.timestamp <= params.endDate!);
    }

    // Sort by timestamp descending
    results.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    // Limit results
    if (params.limit) {
      results = results.slice(0, params.limit);
    }

    return results;
  }

  /**
   * Get audit logs for a specific resource
   */
  async getResourceHistory(resource: string): Promise<AuditLog[]> {
    return this.storage.filter((log) => log.resource === resource);
  }

  /**
   * Get recent audit logs
   */
  async getRecent(limit: number = 100): Promise<AuditLog[]> {
    return this.query({ limit });
  }
}

// Export singleton instance
export const auditLogger = new AuditLogger();

/**
 * Helper function to create audit log from request context
 */
export function createAuditContext(
  user: { id: string; email: string; role: StaffRole },
  request: {
    ip?: string;
    userAgent?: string;
    sessionId?: string;
    requestId?: string;
  }
) {
  return {
    userId: user.id,
    userEmail: user.email,
    userRole: user.role,
    metadata: {
      ip: request.ip || 'unknown',
      userAgent: request.userAgent || 'unknown',
      sessionId: request.sessionId || 'unknown',
      requestId: request.requestId || uuidv4(),
    },
  };
}