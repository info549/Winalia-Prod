"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { AdminUser, StaffRole, BlogAction, blogPermissions } from "@/types";
import { mockAdminUsers, mockStaffMembers } from "@/data/mockData";

interface AuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string; role?: StaffRole }>;
  logout: () => void;
  hasPermission: (requiredRole: StaffRole | StaffRole[]) => boolean;
  hasActionPermission: (action: BlogAction, articleAuthorId?: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// No client-side cookie management needed - API routes handle HttpOnly cookies

// Role hierarchy: management > admin > moderator > journalist
// Journalist is a lateral role (not above/below moderator) but gets level 0
// so hierarchical checks correctly deny them non-blog admin pages.
const roleHierarchy: Record<StaffRole, number> = {
  management: 3,
  admin: 2,
  moderator: 1,
  journalist: 0,
};

// Note: JOURNALIST_ALLOWED_ROUTES and MODERATOR_ALLOWED_ROUTES
// are now defined in @/config/permissions.ts

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount by calling API
  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch('/api/auth/session');
        const data = await response.json();
        
        if (data.user) {
          setUser(data.user);
        }
      } catch (error) {
        // Session check failed, user remains null
        console.error('Session check failed:', error);
      }
      setIsLoading(false);
    };

    checkSession();
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<{ success: boolean; error?: string; role?: StaffRole }> => {
    setIsLoading(true);

    try {
      // Fetch CSRF token first
      const csrfResponse = await fetch('/api/auth/csrf');
      
      if (!csrfResponse.ok) {
        console.error('CSRF token fetch failed:', csrfResponse.status, csrfResponse.statusText);
        setIsLoading(false);
        return { success: false, error: 'Failed to fetch CSRF token' };
      }

      const csrfData = await csrfResponse.json();
      const csrfToken = csrfData.token;

      if (!csrfToken) {
        console.error('CSRF token is missing from response');
        setIsLoading(false);
        return { success: false, error: 'Invalid CSRF token response' };
      }

      // Call API route to login (sets HttpOnly cookie)
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': csrfToken,
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success && data.user) {
        setUser(data.user);
        setIsLoading(false);
        return { success: true, role: data.role };
      } else {
        console.error('Login failed:', data.error);
        setIsLoading(false);
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (error) {
      console.error('Login exception:', error);
      setIsLoading(false);
      return { success: false, error: error instanceof Error ? error.message : 'An error occurred during login' };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      // Call API route to logout (clears HttpOnly cookie)
      await fetch('/api/auth/logout', {
        method: 'POST',
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    setUser(null);
  }, []);

  const hasPermission = useCallback((requiredRole: StaffRole | StaffRole[]): boolean => {
    if (!user) return false;

    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];

    // Journalist is explicitly listed → allow if the required roles include journalist
    if (user.role === 'journalist') {
      return roles.includes('journalist');
    }

    const userLevel = roleHierarchy[user.role];
    // User has permission if their role level is >= any of the required roles
    return roles.some(role => userLevel >= roleHierarchy[role]);
  }, [user]);

  /**
   * Fine-grained action check used by blog features.
   * For ownership-scoped actions (edit_own, delete_own) pass the article's authorId.
   */
  const hasActionPermission = useCallback((action: BlogAction, articleAuthorId?: string): boolean => {
    if (!user) return false;

    const allowedRoles = blogPermissions[action];
    if (!allowedRoles.includes(user.role)) return false;

    // Ownership-scoped actions: journalist can only act on own articles
    if (user.role === 'journalist' && articleAuthorId && articleAuthorId !== user.id) {
      // Check if they also have the "any" variant
      const anyAction = action.replace('_own', '_any') as BlogAction;
      if (anyAction !== action && blogPermissions[anyAction]) {
        return blogPermissions[anyAction].includes(user.role);
      }
      return false;
    }

    return true;
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        hasPermission,
        hasActionPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};