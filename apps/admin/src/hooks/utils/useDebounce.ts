import { useCallback, useRef, useState } from 'react';

/**
 * Debounce hook to delay function execution
 * Useful for search inputs and other high-frequency events
 */
export function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const callbackRef = useRef(callback);

  // Update callback ref when it changes
  callbackRef.current = callback;

  return useCallback(
    ((...args: any[]) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    }) as T,
    [delay]
  );
}

/**
 * Hook for async actions with loading state and duplicate prevention
 * Prevents race conditions and duplicate submissions
 */
export function useAsyncAction<T extends (...args: any[]) => Promise<any>>(
  action: T
): [T, boolean] {
  const [isLoading, setIsLoading] = useState(false);
  const isExecutingRef = useRef(false);

  const wrappedAction = useCallback(
    (async (...args) => {
      // Prevent duplicate calls while action is executing
      if (isExecutingRef.current) {
        console.warn('Action already in progress, ignoring duplicate call');
        return;
      }

      isExecutingRef.current = true;
      setIsLoading(true);
      
      try {
        return await action(...args);
      } finally {
        setIsLoading(false);
        isExecutingRef.current = false;
      }
    }) as T,
    [action]
  );

  return [wrappedAction, isLoading];
}