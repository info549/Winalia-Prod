/**
 * Hook to filter menu items based on user role permissions
 */

import { useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { MenuItem, SubMenuItem } from '@/config/menu';
import { StaffRole } from '@/types';

/**
 * Check if user has permission to access a menu item
 */
function hasMenuPermission(userRole: StaffRole | undefined, requiredRoles?: StaffRole[]): boolean {
  if (!userRole) return false;
  if (!requiredRoles || requiredRoles.length === 0) return true;
  return requiredRoles.includes(userRole);
}

/**
 * Filter submenu items based on user role
 */
function filterSubItems(subItems: SubMenuItem[] | undefined, userRole: StaffRole | undefined): SubMenuItem[] {
  if (!subItems) return [];
  return subItems.filter(subItem => hasMenuPermission(userRole, subItem.requiredRoles));
}

/**
 * Hook to get filtered menu items based on current user's role
 */
export function useFilteredMenu(menuItems: MenuItem[]): MenuItem[] {
  const { user } = useAuth();

  return useMemo(() => {
    if (!user) return [];

    return menuItems
      .filter(item => hasMenuPermission(user.role, item.requiredRoles))
      .map(item => ({
        ...item,
        subItems: item.subItems ? filterSubItems(item.subItems, user.role) : undefined,
      }))
      .filter(item => {
        // Remove parent items that have no accessible subitems
        if (item.subItems !== undefined && item.subItems.length === 0) {
          return false;
        }
        return true;
      });
  }, [user, menuItems]);
}