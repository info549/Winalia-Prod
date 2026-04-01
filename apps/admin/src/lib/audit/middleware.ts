import { NextRequest, NextResponse } from 'next/server';
import { auditLogger, createAuditContext } from './logger';
import type { CreateAuditLogInput } from './types';
import type { StaffRole } from '@/types';

/**
 * Higher-order function to wrap API routes with automatic audit logging
 * Logs both successful and failed operations
 */
export function withAudit(
  handler: (req: NextRequest) => Promise<NextResponse>,
  auditConfig: {
    action: CreateAuditLogInput['action'];
    resourceType: CreateAuditLogInput['resourceType'];
    getResource: (req: NextRequest, body?: any) => string;
    getSeverity?: () => CreateAuditLogInput['severity'];
  }
) {
  return async (req: NextRequest) => {
    const startTime = Date.now();
    let response: NextResponse;
    let body: any;

    try {
      // Parse request body if present
      if (req.method !== 'GET') {
        const text = await req.text();
        body = text ? JSON.parse(text) : {};
        // Recreate request with body for handler
        req = new NextRequest(req.url, {
          ...req,
          body: text,
        });
      }

      // Execute the handler
      response = await handler(req);

      // Extract user context from request (set by auth middleware)
      const user = await getUserFromRequest(req);
      
      if (user) {
        // Log successful action
        await auditLogger.logSuccess(
          {
            action: auditConfig.action,
            resource: auditConfig.getResource(req, body),
            resourceType: auditConfig.resourceType,
            severity: auditConfig.getSeverity?.(),
            changes: body ? { before: {}, after: body } : undefined,
          },
          createAuditContext(user, {
            ip: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown',
            userAgent: req.headers.get('user-agent') || 'unknown',
            requestId: req.headers.get('x-request-id') || crypto.randomUUID(),
          })
        );
      }

      return response;
    } catch (error) {
      const user = await getUserFromRequest(req);
      
      if (user) {
        // Log failed action
        await auditLogger.logFailure(
          {
            action: auditConfig.action,
            resource: auditConfig.getResource(req, body),
            resourceType: auditConfig.resourceType,
            severity: 'critical',
          },
          createAuditContext(user, {
            ip: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown',
            userAgent: req.headers.get('user-agent') || 'unknown',
            requestId: req.headers.get('x-request-id') || crypto.randomUUID(),
          }),
          error as Error
        );
      }

      throw error;
    }
  };
}

/**
 * Extract user information from authenticated request
 */
async function getUserFromRequest(
  req: NextRequest
): Promise<{ id: string; email: string; role: StaffRole } | null> {
  try {
    // Get session from cookie (set by auth middleware)
    const sessionCookie = req.cookies.get('admin_session')?.value;
    if (!sessionCookie) return null;

    // In production, verify JWT and extract user info
    // For now, return mock data
    // TODO: Integrate with actual auth system
    return {
      id: 'user-123',
      email: 'admin@winalia.com',
      role: 'management',
    };
  } catch {
    return null;
  }
}

/**
 * Manual audit logging helper for use in API routes
 */
export async function logAudit(
  req: NextRequest,
  input: CreateAuditLogInput
): Promise<void> {
  const user = await getUserFromRequest(req);
  
  if (!user) {
    console.warn('[AUDIT] Cannot log action: No user context');
    return;
  }

  await auditLogger.logSuccess(
    input,
    createAuditContext(user, {
      ip: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown',
      userAgent: req.headers.get('user-agent') || 'unknown',
      requestId: req.headers.get('x-request-id') || crypto.randomUUID(),
    })
  );
}