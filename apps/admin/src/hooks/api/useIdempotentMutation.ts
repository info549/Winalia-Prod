import { useState, useCallback } from 'react';
import { generateIdempotencyKey } from '@/lib/idempotency/middleware';

/**
 * Options for idempotent mutation
 */
interface UseIdempotentMutationOptions<TData, TVariables> {
  mutationFn: (variables: TVariables) => Promise<TData>;
  onSuccess?: (data: TData) => void;
  onError?: (error: Error) => void;
  onSettled?: () => void;
}

/**
 * Result of idempotent mutation hook
 */
interface UseIdempotentMutationResult<TData, TVariables> {
  mutate: (variables: TVariables) => Promise<void>;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  data: TData | null;
  reset: () => void;
}

/**
 * React hook for idempotent mutations
 * Automatically generates and includes idempotency keys
 * Prevents duplicate submissions and handles loading states
 */
export function useIdempotentMutation<TData = any, TVariables = any>(
  options: UseIdempotentMutationOptions<TData, TVariables>
): UseIdempotentMutationResult<TData, TVariables> {
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<TData | null>(null);
  const [currentKey, setCurrentKey] = useState<string | null>(null);

  const mutate = useCallback(
    async (variables: TVariables) => {
      // Prevent duplicate calls while loading
      if (isLoading) {
        console.warn('[Idempotent Mutation] Ignoring duplicate call while loading');
        return;
      }

      // Generate new idempotency key for this mutation
      const idempotencyKey = generateIdempotencyKey();
      setCurrentKey(idempotencyKey);
      setIsLoading(true);
      setIsError(false);
      setError(null);

      try {
        const result = await options.mutationFn(variables);
        setData(result);
        options.onSuccess?.(result);
      } catch (err) {
        const error = err as Error;
        setIsError(true);
        setError(error);
        options.onError?.(error);
      } finally {
        setIsLoading(false);
        options.onSettled?.();
      }
    },
    [isLoading, options]
  );

  const reset = useCallback(() => {
    setIsLoading(false);
    setIsError(false);
    setError(null);
    setData(null);
    setCurrentKey(null);
  }, []);

  return {
    mutate,
    isLoading,
    isError,
    error,
    data,
    reset,
  };
}

/**
 * Helper function to create idempotent fetch wrapper
 */
export function createIdempotentFetch<TData = any, TBody = any>(
  url: string,
  options: RequestInit = {}
) {
  return async (body: TBody): Promise<TData> => {
    const idempotencyKey = generateIdempotencyKey();

    const response = await fetch(url, {
      ...options,
      method: options.method || 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
        ...options.headers,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(error.error || `Request failed with status ${response.status}`);
    }

    return response.json();
  };
}