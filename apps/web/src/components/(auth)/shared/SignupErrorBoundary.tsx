'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  showRetry?: boolean;
  showHome?: boolean;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  errorId: string;
  retryCount: number;
}

export class SignupErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: '',
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      error,
      errorId: `error_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Signup Error Boundary caught an error:', error, errorInfo);
    }

    // Call custom error handler
    this.props.onError?.(error, errorInfo);

    // Log to error reporting service in production
    if (process.env.NODE_ENV === 'production') {
      // TODO: Send to error reporting service (Sentry, LogRocket, etc.)
      console.error('Production error:', {
        errorId: this.state.errorId,
        message: error.message,
        stack: error.stack,
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      });
    }
  }

  handleRetry = () => {
    if (this.state.retryCount < 3) {
      this.setState(prevState => ({
        hasError: false,
        error: null,
        errorInfo: null,
        retryCount: prevState.retryCount + 1,
      }));
    }
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
          >
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5, repeat: 2, repeatDelay: 1 }}
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100"
            >
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </motion.div>

            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              Something went wrong
            </h2>

            <p className="mb-6 text-gray-600">
              We encountered an unexpected error during signup. Don't worry, your progress is safe.
            </p>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mb-6 text-left">
                <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                  Error Details (Development Only)
                </summary>
                <div className="mt-2 rounded bg-gray-100 p-3 text-xs">
                  <p className="font-mono text-red-600">
                    Error ID: {this.state.errorId}
                  </p>
                  <p className="font-mono text-red-600 mt-1">
                    {this.state.error.message}
                  </p>
                  {this.state.error.stack && (
                    <pre className="mt-2 overflow-auto text-gray-700">
                      {this.state.error.stack?.slice(0, 500)}...
                    </pre>
                  )}
                </div>
              </details>
            )}

            <div className="space-y-3">
              {this.props.showRetry !== false && this.state.retryCount < 3 && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={this.handleRetry}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-3 text-white shadow-md transition-shadow hover:shadow-lg"
                >
                  <RefreshCw className="h-4 w-4" />
                  Try Again {this.state.retryCount > 0 && `(${this.state.retryCount}/3)`}
                </motion.button>
              )}

              {this.props.showHome !== false && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={this.handleGoHome}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 shadow-sm transition-colors hover:bg-gray-50"
                >
                  <Home className="h-4 w-4" />
                  Go to Homepage
                </motion.button>
              )}

              {this.state.retryCount >= 3 && (
                <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
                  <p className="font-medium">Maximum retry attempts reached</p>
                  <p className="mt-1">Please refresh the page or contact support if the problem persists.</p>
                </div>
              )}
            </div>

            <div className="mt-6 text-xs text-gray-500">
              Error ID: {this.state.errorId}
            </div>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Hook for functional components to use error boundaries
export function useSignupErrorBoundary() {
  return {
    ErrorBoundary: SignupErrorBoundary,
  };
}

// Higher-order component for wrapping components
export function withSignupErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  errorBoundaryProps?: Omit<Props, 'children'>
) {
  return function WrappedComponent(props: P) {
    return (
      <SignupErrorBoundary {...errorBoundaryProps}>
        <Component {...props} />
      </SignupErrorBoundary>
    );
  };
}
