"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { MODERATOR_ALLOWED_ROUTES, JOURNALIST_ALLOWED_ROUTES } from "@/config/permissions";
import { StaffRole } from "@/types";

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: StaffRole | StaffRole[];
}

export default function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading, hasPermission } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth");
    }
  }, [isAuthenticated, isLoading, router]);

  // Check role permissions
  useEffect(() => {
    if (!isLoading && isAuthenticated && requiredRole) {
      if (!hasPermission(requiredRole)) {
        router.push("/");
      }
    }
  }, [isAuthenticated, isLoading, requiredRole, hasPermission, router]);

  // Moderator route restriction: only allow matches, disputes, settings
  const isModeratorBlocked =
    isAuthenticated &&
    user?.role === 'moderator' &&
    !MODERATOR_ALLOWED_ROUTES.some((route) => pathname === route || pathname.startsWith(route + '/'));

  // Journalist route restriction: only allow blog routes
  const isJournalistBlocked =
    isAuthenticated &&
    user?.role === 'journalist' &&
    !JOURNALIST_ALLOWED_ROUTES.some((route) => pathname === route || pathname.startsWith(route + '/'));

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#080b12]">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-brand-500 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render children if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#080b12]">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-brand-500 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  // Check role permission (explicit requiredRole prop)
  if (requiredRole && !hasPermission(requiredRole)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#080b12]">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-error-100 dark:bg-error-900/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🚫</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h2>
          <p className="text-gray-500 dark:text-gray-400">You don&apos;t have permission to access this page.</p>
        </div>
      </div>
    );
  }

  // Moderator blocked from non-permitted routes
  if (isModeratorBlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#080b12]">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🛡️</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Limited Access</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-4">Your moderator account has access to Matches, Disputes, and Settings.</p>
          <button
            onClick={() => router.push('/matches')}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors"
          >
            Go to Matches
          </button>
        </div>
      </div>
    );
  }

  // Journalist blocked from non-blog routes
  if (isJournalistBlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#080b12]">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-warning-100 dark:bg-warning-900/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✍️</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Blog Access Only</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-4">Your journalist account only has access to the Blog module.</p>
          <button
            onClick={() => router.push('/blog')}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors"
          >
            Go to Blog
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}