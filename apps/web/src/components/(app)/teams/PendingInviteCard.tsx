'use client';

import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

type PendingInviteCardProps = {
  id: string;
  teamName: string;
  invitedBy: string;
  date: string;
  onAccept: () => void;
  onDecline: () => void;
};

export default function PendingInviteCard({
  teamName,
  invitedBy,
  date,
  onAccept,
  onDecline,
}: PendingInviteCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 transition-colors duration-200 hover:bg-gray-100 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">{teamName}</p>
          <p className="text-xs text-gray-600 dark:text-white/60">
            Invited by {invitedBy} · {date}
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAccept}
          className="flex-1 rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-2 text-xs font-semibold text-white transition-opacity duration-200 hover:opacity-90 sm:flex-none"
        >
          Accept
        </motion.button>
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onDecline}
          className="flex-1 rounded-full border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition-colors duration-200 hover:bg-gray-50 sm:flex-none dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
        >
          Decline
        </motion.button>
      </div>
    </div>
  );
}
