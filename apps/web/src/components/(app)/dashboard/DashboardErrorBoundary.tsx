'use client';

import React from 'react';

interface DashboardErrorBoundaryState {
  hasError: boolean;
}

interface DashboardErrorBoundaryProps {
  children: React.ReactNode;
  reset?: () => void;
}

export default class DashboardErrorBoundary extends React.Component<
  DashboardErrorBoundaryProps,
  DashboardErrorBoundaryState
> {
  constructor(props: DashboardErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): DashboardErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Future: Sentry.captureException(error)
    console.error('Dashboard error captured:', error, info);
  }

  handleRetry = () => {
    if (this.props.reset) {
      this.setState({ hasError: false }, () => {
        this.props.reset?.();
      });
      return;
    }

    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-96 flex-col items-center justify-center gap-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Something went wrong</h2>
          <p className="text-gray-500 dark:text-white/70">We're having trouble loading your dashboard.</p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-2 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
