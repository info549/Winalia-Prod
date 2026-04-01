/**
 * Global error handler setup for catching unhandled errors and promise rejections
 * Prevents silent failures and provides better error visibility
 */
export function setupGlobalErrorHandlers() {
  if (typeof window === 'undefined') return;

  // Catch unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    
    // Prevent default browser behavior
    event.preventDefault();
    
    // TODO: Send to monitoring service (Sentry) when integrated
    // Sentry.captureException(event.reason);
    
    // Show user-friendly error notification
    // toast.error('An unexpected error occurred. Please try again.');
  });

  // Catch global errors
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    
    // TODO: Send to monitoring service
    // Sentry.captureException(event.error);
  });

  // Log when handlers are initialized
  console.log('[Global Error Handlers] Initialized');
}