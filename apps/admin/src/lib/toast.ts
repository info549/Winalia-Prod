/**
 * Toast Notification Helper
 * Wrapper around ToastContext for convenient usage
 * 
 * This file provides a simple API that matches the previous console.log implementation
 * but now uses the proper ToastContext with visual notifications.
 */

import { useToast as useToastContext } from '@/context/ToastContext';

/**
 * Hook to access toast notifications
 * Must be used within a component (inside ToastProvider)
 */
export function useToast() {
  return useToastContext();
}

/**
 * Helper object for quick toast calls
 * Note: This should only be used within React components
 * For use in event handlers, use the useToast hook
 */
let toastInstance: ReturnType<typeof useToastContext> | null = null;

export function setToastInstance(instance: ReturnType<typeof useToastContext>) {
  toastInstance = instance;
}

export const toast = {
  success: (title: string, message?: string) => {
    if (toastInstance) {
      toastInstance.addToast({ type: 'success', title, message });
    } else {
      console.warn('[Toast] ToastContext not initialized. Use useToast() hook instead.');
    }
  },
  error: (title: string, message?: string) => {
    if (toastInstance) {
      toastInstance.addToast({ type: 'error', title, message });
    } else {
      console.warn('[Toast] ToastContext not initialized. Use useToast() hook instead.');
      console.error(`[ERROR] ${title}${message ? `: ${message}` : ''}`);
    }
  },
};