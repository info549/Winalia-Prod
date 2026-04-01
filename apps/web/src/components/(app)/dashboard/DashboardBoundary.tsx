'use client';

import type { PropsWithChildren } from 'react';
import DashboardErrorBoundary from '@/components/(app)/dashboard/DashboardErrorBoundary';

export default function DashboardBoundary({ children }: PropsWithChildren) {
  const handleBoundaryReset = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  // Future: tie into React Query's resetErrorBoundary once client-side fetching is enabled
  return <DashboardErrorBoundary reset={handleBoundaryReset}>{children}</DashboardErrorBoundary>;
}
