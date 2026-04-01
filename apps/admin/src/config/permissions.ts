/**
 * Role-Based Access Control (RBAC) Configuration
 * Defines module permissions and access control for different staff roles
 */

import { StaffRole } from '@/types';

/**
 * Module permissions mapping
 * Each module lists which roles are allowed to access it
 */
export const modulePermissions: Record<string, StaffRole[]> = {
  dashboard: ['management', 'admin', 'moderator', 'journalist'],
  users: ['management', 'admin'],
  affiliates: ['management', 'admin'],
  wallets: ['management', 'admin'],
  deposits: ['management', 'admin'],
  withdrawals: ['management', 'admin'],
  kyc: ['management', 'admin'],
  matches: ['management', 'admin', 'moderator'],
  disputes: ['management', 'admin', 'moderator'],
  shop: ['management', 'admin'],
  battlePass: ['management', 'admin'],
  profits: ['management', 'admin'],
  blog: ['management', 'admin', 'journalist'],
  blogDashboard: ['management', 'admin', 'journalist'],
  blogMy: ['management', 'admin', 'journalist'],
  blogReview: ['management', 'admin'],
  blogAudit: ['management', 'admin'],
  audit: ['management'],
  staff: ['management'],
  support: ['management', 'admin'],
  settings: ['management', 'admin', 'moderator', 'journalist'],
};

/**
 * Check if a user role has permission to access a module
 */
export function hasModulePermission(userRole: StaffRole, module: string): boolean {
  const allowedRoles = modulePermissions[module];
  if (!allowedRoles) return false;
  return allowedRoles.includes(userRole);
}

/**
 * Get all accessible modules for a given role
 */
export function getAccessibleModules(userRole: StaffRole): string[] {
  return Object.keys(modulePermissions).filter(module =>
    modulePermissions[module].includes(userRole)
  );
}

/**
 * Route to module mapping
 * Maps route paths to module permission keys
 */
export const routeModuleMap: Record<string, string> = {
  '/': 'dashboard',
  '/users': 'users',
  '/affiliates': 'affiliates',
  '/wallets': 'wallets',
  '/deposits': 'deposits',
  '/withdrawals': 'withdrawals',
  '/kyc': 'kyc',
  '/matches': 'matches',
  '/disputes': 'disputes',
  '/shop': 'shop',
  '/battle-pass': 'battlePass',
  '/profits': 'profits',
  '/blog': 'blog',
  '/blog/dashboard': 'blogDashboard',
  '/blog/my': 'blogMy',
  '/blog/review': 'blogReview',
  '/blog/audit': 'blogAudit',
  '/audit': 'audit',
  '/staff': 'staff',
  '/support': 'support',
  '/settings': 'settings',
};

/**
 * Check if a user role has permission to access a route
 */
export function hasRoutePermission(userRole: StaffRole, route: string): boolean {
  // Find the module for this route
  const module = routeModuleMap[route];
  if (!module) {
    // If route not in map, check if it's a sub-route
    const parentRoute = Object.keys(routeModuleMap).find(r => route.startsWith(r + '/'));
    if (parentRoute) {
      const parentModule = routeModuleMap[parentRoute];
      return hasModulePermission(userRole, parentModule);
    }
    // Default to denying access for unmapped routes
    return false;
  }
  return hasModulePermission(userRole, module);
}

/**
 * Allowed routes for each role (for route blocking in AuthGuard)
 */
export const MODERATOR_ALLOWED_ROUTES = [
  '/',
  '/matches',
  '/disputes',
  '/settings',
];

export const JOURNALIST_ALLOWED_ROUTES = [
  '/',
  '/blog',
  '/blog/dashboard',
  '/blog/my',
  '/settings',
];

/**
 * Get allowed routes for a specific role
 */
export function getAllowedRoutes(role: StaffRole): string[] {
  switch (role) {
    case 'moderator':
      return MODERATOR_ALLOWED_ROUTES;
    case 'journalist':
      return JOURNALIST_ALLOWED_ROUTES;
    case 'admin':
    case 'management':
      // Admin and management have access to all routes
      return Object.keys(routeModuleMap);
    default:
      return [];
  }
}