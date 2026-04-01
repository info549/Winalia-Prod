import { useCallback } from 'react';
import { useFireAndForgetAction } from './useOptimisticAction';
import { useToast } from '@/lib/toast';

export function useSupportActions() {
  const { run, isSubmitting, error } = useFireAndForgetAction();
  const { addToast } = useToast();

  // Send reply to ticket
  const sendReply = useCallback(
    async (ticketId: string, message: string): Promise<boolean> => {
      if (!message.trim()) {
        addToast({ type: 'error', title: 'Validation Error', message: 'Reply message cannot be empty' });
        return false;
      }
      return run({
        toast: { title: 'Reply Sent', message: 'Your reply has been sent to the user' },
        errorToast: { title: 'Send Failed', message: 'Failed to send reply' },
      });
    },
    [run, addToast]
  );

  // Mark ticket as resolved
  const markResolved = useCallback(
    async (ticketId: string): Promise<boolean> => {
      if (!confirm('Mark this ticket as resolved?')) {
        return false;
      }
      return run({
        toast: { title: 'Ticket Resolved', message: 'Ticket has been marked as resolved' },
        errorToast: { title: 'Action Failed', message: 'Failed to resolve ticket' },
      });
    },
    [run]
  );

  return {
    sendReply,
    markResolved,
    isSubmitting,
    error,
  };
}
