'use client';

import { motion } from 'framer-motion';
import { Clock, MapPin, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

import Modal from '@/components/ui/Modal';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type ActiveSession = {
  id: string;
  deviceName: string;
  location: string;
  lastActive: string;
  isCurrent?: boolean;
};

export type ActiveSessionsModalProps = {
  open: boolean;
  sessions: ActiveSession[];
  onClose: () => void;
  onRevoke: (id: string) => Promise<boolean | void> | boolean | void;
  onRevokeOthers: () => Promise<boolean | void> | boolean | void;
  isRevokingId?: string | null;
  isRevokingOthers?: boolean;
};

export default function ActiveSessionsModal({
  open,
  sessions,
  onClose,
  onRevoke,
  onRevokeOthers,
  isRevokingId,
  isRevokingOthers,
}: ActiveSessionsModalProps) {
  const variants = useAccessibleVariants();
  const descriptionId = 'active-sessions-description';

  const subtitle = `${sessions.length} device${sessions.length === 1 ? '' : 's'} currently logged in`;
  const toastStyles = {
    success: {
      style: {
        background: 'linear-gradient(135deg, #7414FF 0%, #C91FB5 100%)',
        color: '#ffffff',
        border: '1px solid rgba(255,255,255,0.15)',
        boxShadow: '0 10px 30px rgba(13, 8, 35, 0.35)',
      },
    },
    error: {
      style: {
        background: '#201428',
        color: '#FFD2F6',
        border: '1px solid rgba(201, 31, 181, 0.35)',
        boxShadow: '0 10px 30px rgba(5, 5, 10, 0.65)',
      },
    },
  } as const;

  const handleRevoke = async (sessionId: string) => {
    try {
      const result = await onRevoke(sessionId);
      if (result === false) return;
      toast.success('Session revoked', toastStyles.success);
    } catch (error) {
      console.error('Failed to revoke session', error);
      toast.error('Unable to revoke session. Try again.', toastStyles.error);
    }
  };

  const handleRevokeOthers = async () => {
    try {
      const result = await onRevokeOthers();
      if (result === false) return;
      toast.success('Other sessions revoked', toastStyles.success);
    } catch (error) {
      console.error('Failed to revoke other sessions', error);
      toast.error('Unable to revoke other sessions. Try again.', toastStyles.error);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Active Sessions" descriptionId={descriptionId}>
      <motion.div
        className="flex min-h-[calc(100vh-5rem)] flex-col justify-between space-y-6 sm:min-h-[55vh]"
        variants={variants.fadeInUp(8)}
        initial="hidden"
        animate="visible"
        exit="hidden"
        aria-live="polite"
      >
        <div className="space-y-4">
          <p id={descriptionId} className="text-sm text-gray-500 dark:text-white/70 sm:text-base">
            {subtitle}
          </p>

          <div className="space-y-3 rounded-3xl border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/5 sm:p-4">
            {sessions.length === 0 ? (
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-white/70">
                <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <p>Only this device is currently logged in.</p>
              </div>
            ) : (
              <ul
                className="space-y-3"
                role="list"
                aria-label="Active sessions list"
              >
                {sessions.map((session) => (
                  <li
                    key={session.id}
                    className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 text-sm text-gray-900 dark:border-white/10 dark:bg-black/30 dark:text-gray-200 sm:flex-row sm:items-center sm:justify-between sm:p-4"
                    tabIndex={0}
                    role="group"
                    aria-label={`Session on ${session.deviceName} from ${session.location}, last active ${session.lastActive}`}
                    onKeyDown={(event) => {
                      if (event.key !== 'Enter' && event.key !== ' ') return;
                      if (event.currentTarget !== event.target) return;
                      event.preventDefault();
                      if (isRevokingId === session.id) return;
                      void handleRevoke(session.id);
                    }}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <MonitorSmartphone className="h-4 w-4 text-winalia-violet" aria-hidden="true" />
                        <span className="font-medium text-gray-900 dark:text-white">{session.deviceName}</span>
                        {session.isCurrent && (
                          <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
                            This device
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          <span>{session.location}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          <span>Last active {session.lastActive}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:self-start">
                      <button
                        type="button"
                        onClick={() => {
                          void handleRevoke(session.id);
                        }}
                        disabled={isRevokingId === session.id}
                        className="inline-flex min-h-[44px] items-center rounded-full border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-400 hover:bg-red-100 dark:border-red-500/40 dark:bg-transparent dark:text-red-300 dark:hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                        aria-label={`Revoke session for ${session.deviceName}`}
                        aria-disabled={isRevokingId === session.id || undefined}
                      >
                        {isRevokingId === session.id ? 'Revoking…' : 'Revoke'}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
            aria-label="Close active sessions overview"
          >
            Close
          </button>

          {sessions.length > 1 && (
            <button
              type="button"
              onClick={() => {
                void handleRevokeOthers();
              }}
              disabled={isRevokingOthers}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              aria-label="Revoke all other active sessions"
            >
              {isRevokingOthers ? 'Revoking other sessions…' : 'Revoke All Other Sessions'}
            </button>
          )}
        </div>
      </motion.div>
    </Modal>
  );
}
