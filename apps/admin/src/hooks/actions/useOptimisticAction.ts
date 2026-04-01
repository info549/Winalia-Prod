import { useState, useCallback, useRef } from 'react';
import { simulateApi } from '@/lib/mockApi';
import { useToast } from '@/lib/toast';
import { apiDefaults } from '@/config/features';
import type { SimulateApiOptions } from '@/lib/mockApi'

/**
 * Describes one optimistic action: what to dispatch, how to rollback,
 * and what toast to show on success/failure.
 */
export interface ActionDescriptor<TDispatch> {
  /** Dispatched immediately (optimistic). */
  optimistic: TDispatch;
  /** Dispatched if the API call fails (rollback). */
  rollback: TDispatch;
  /** Toast shown on success. */
  toast: { title: string; message: string };
  /** Toast shown on failure (defaults to generic). */
  errorToast?: { title: string; message: string };
  /** Override simulateApi options per action. */
  apiOptions?: SimulateApiOptions;
}

/**
 * Standard return contract for every use<Domain>Actions hook.
 */
export interface ActionHookReturn<TActions extends Record<string, (...args: any[]) => Promise<boolean>>> {
  /** Named action functions. */
  actions: TActions;
  /** True while any action is in-flight. */
  isSubmitting: boolean;
  /** Last error from a failed action, cleared on next attempt. */
  error: Error | null;
}

/**
 * Core helper — executes an optimistic action cycle:
 *   1. Snapshot current state (via rollback action)
 *   2. Dispatch optimistic update
 *   3. Call API
 *   4. On success → toast success
 *   5. On failure → dispatch rollback → toast error
 *
 * Returns { run, isSubmitting, error } where `run` accepts an ActionDescriptor.
 */
export function useOptimisticAction<TDispatch>(
  dispatch: React.Dispatch<TDispatch>
) {
  const { addToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  // Guard against concurrent actions
  const inflightRef = useRef(false);

  const run = useCallback(
    async (descriptor: ActionDescriptor<TDispatch>): Promise<boolean> => {
      if (inflightRef.current) return false;
      inflightRef.current = true;
      setIsSubmitting(true);
      setError(null);

      // 1. Optimistic update
      dispatch(descriptor.optimistic);

      // 2. API call
      const result = await simulateApi(descriptor.apiOptions ?? { delay: apiDefaults.actionDelay });

      setIsSubmitting(false);
      inflightRef.current = false;

      if (result.success) {
        // 3a. Success toast
        addToast({ type: 'success', ...descriptor.toast });
        return true;
      } else {
        // 3b. Rollback + error toast
        dispatch(descriptor.rollback);
        const errMsg = result.error || descriptor.errorToast?.message || 'Operation failed';
        setError(new Error(errMsg));
        addToast({
          type: 'error',
          title: descriptor.errorToast?.title || 'Action Failed',
          message: errMsg,
        });
        return false;
      }
    },
    [dispatch, addToast]
  );

  return { run, isSubmitting, error };
}

/**
 * Lightweight variant for fire-and-forget actions (no dispatch/rollback).
 * Used by domains like matches, support, settings where there is no
 * local state to optimistically update.
 */
export function useFireAndForgetAction() {
  const { addToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const inflightRef = useRef(false);

  const run = useCallback(
    async (opts: {
      toast: { title: string; message: string };
      errorToast?: { title: string; message: string };
      apiOptions?: SimulateApiOptions;
    }): Promise<boolean> => {
      if (inflightRef.current) return false;
      inflightRef.current = true;
      setIsSubmitting(true);
      setError(null);

      const result = await simulateApi(opts.apiOptions ?? { delay: apiDefaults.actionDelay });

      setIsSubmitting(false);
      inflightRef.current = false;

      if (result.success) {
        addToast({ type: 'success', ...opts.toast });
        return true;
      } else {
        const errMsg = result.error || opts.errorToast?.message || 'Operation failed';
        setError(new Error(errMsg));
        addToast({
          type: 'error',
          title: opts.errorToast?.title || 'Action Failed',
          message: errMsg,
        });
        return false;
      }
    },
    [addToast]
  );

  return { run, isSubmitting, error };
}