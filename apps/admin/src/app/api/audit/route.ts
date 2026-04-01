import { NextRequest, NextResponse } from 'next/server';
import { auditLogger } from '@/lib/audit/logger';
import type { AuditLogQuery } from '@/lib/audit/types';

/**
 * GET /api/audit - Query audit logs
 * Query parameters:
 * - userId: Filter by user ID
 * - action: Filter by action type
 * - startDate: Filter by start date (ISO string)
 * - endDate: Filter by end date (ISO string)
 * - limit: Number of results to return
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const query: AuditLogQuery = {
      userId: searchParams.get('userId') || undefined,
      action: searchParams.get('action') as any || undefined,
      startDate: searchParams.get('startDate') 
        ? new Date(searchParams.get('startDate')!) 
        : undefined,
      endDate: searchParams.get('endDate') 
        ? new Date(searchParams.get('endDate')!) 
        : undefined,
      limit: searchParams.get('limit') 
        ? parseInt(searchParams.get('limit')!) 
        : 100,
    };

    const logs = await auditLogger.query(query);

    return NextResponse.json({
      success: true,
      data: logs,
      count: logs.length,
    });
  } catch (error) {
    console.error('Audit log query error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to query audit logs' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/audit/resource/:resourceId - Get audit history for a specific resource
 */
export async function getResourceHistory(resourceId: string) {
  try {
    const logs = await auditLogger.getResourceHistory(resourceId);
    return NextResponse.json({
      success: true,
      data: logs,
      count: logs.length,
    });
  } catch (error) {
    console.error('Resource history error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to get resource history' },
      { status: 500 }
    );
  }
}