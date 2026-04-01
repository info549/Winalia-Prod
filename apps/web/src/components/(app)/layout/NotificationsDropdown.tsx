'use client';

import { useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Clock,
  Inbox,
  X,
} from 'lucide-react';
import { useDropdown } from '@/context/DropdownContext';
import type { HeaderNotification, HeaderNotificationCategory } from '@/data/mocks/headerMocks';

const DROPDOWN_ID = 'notifications';

type DropdownFilter = HeaderNotificationCategory;

export type NotificationsDropdownProps = {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  unreadCount: number;
  notifications: HeaderNotification[];
  onMarkAllRead: () => void;
  onMarkItemRead: (id: number) => void;
};

export function NotificationsDropdown({
  isOpen: externalIsOpen,
  onClose: externalOnClose,
  onOpen: externalOnOpen,
  unreadCount,
  notifications,
  onMarkAllRead,
  onMarkItemRead,
}: NotificationsDropdownProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isDropdownOpen, openDropdown, closeDropdown } = useDropdown();
  const isOpen = isDropdownOpen(DROPDOWN_ID);
  const onClose = closeDropdown;
  const onOpen = () => openDropdown(DROPDOWN_ID);

  const filteredNotifications = notifications;

  const unreadDropdownCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications],
  );

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => (isOpen ? onClose() : onOpen())}
        data-dropdown-toggle
        className={`group relative flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-600 shadow-sm transition hover:bg-gray-200 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#1a1f32] dark:to-[#101528] dark:text-white dark:shadow-inner dark:hover:from-[#22283d] dark:hover:to-[#141a2f] sm:h-10 sm:w-10 ${
          isOpen ? 'ring-2 ring-winalia-rose/50' : ''
        }`}
        aria-label="Notifications"
      >
        <span className="absolute inset-0 rounded-full bg-winalia-rose/20 opacity-0 blur-xl transition group-hover:opacity-100" />
        <Bell className="relative h-4 w-4 sm:h-5 sm:w-5" />
        <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-r from-winalia-rose to-winalia-violet text-[8px] font-bold text-white shadow-lg sm:h-4 sm:w-4 sm:text-[9px]">
          {unreadCount}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            data-dropdown-content
            data-dropdown-id={DROPDOWN_ID}
            className="absolute right-0 z-40 mt-2 w-[calc(100vw-1.5rem)] max-w-[24rem] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#0d1220]"
          >
            {/* Header */}
            <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white px-4 py-3 dark:border-white/5 dark:from-white/5 dark:to-transparent">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-md shadow-winalia-violet/30">
                    <Bell className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">Notifications</p>
                    <p className="text-[10px] font-medium text-gray-500 dark:text-white/50">
                      {unreadDropdownCount > 0 ? `${unreadDropdownCount} unread` : 'All caught up'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {unreadDropdownCount > 0 && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={onMarkAllRead}
                      className="rounded-lg bg-gradient-to-r from-winalia-violet/10 to-winalia-rose/10 px-3 py-1.5 text-[10px] font-bold text-winalia-violet transition-all hover:from-winalia-violet/20 hover:to-winalia-rose/20 hover:shadow-sm dark:from-winalia-violet/20 dark:to-winalia-rose/20 dark:text-white dark:hover:from-winalia-violet/30 dark:hover:to-winalia-rose/30"
                    >
                      Mark all read
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 shadow-sm transition-all hover:from-gray-300 hover:to-gray-400 hover:shadow dark:from-white/10 dark:to-white/5 dark:text-white/70 dark:hover:from-white/20 dark:hover:to-white/10"
                    aria-label="Close notifications"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-80 overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {filteredNotifications.length === 0 && (
                  <div className="p-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-white/10">
                      <Inbox className="h-6 w-6 text-gray-400 dark:text-white/40" />
                    </div>
                    <p className="text-sm font-semibold text-gray-600 dark:text-white/60">No notifications</p>
                    <p className="mt-1 text-xs text-gray-400 dark:text-white/40">You're all caught up!</p>
                  </div>
                )}

                {filteredNotifications.map((notification, index) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.15, delay: index * 0.02, ease: 'easeOut' }}
                    className={`group relative cursor-pointer border-b border-gray-100 p-4 transition-all last:border-b-0 dark:border-white/5 ${
                      notification.unread
                        ? 'bg-gradient-to-r from-winalia-violet/5 to-transparent dark:from-winalia-violet/10 dark:to-transparent'
                        : 'hover:bg-gray-50 dark:hover:bg-white/5'
                    }`}
                  >
                    {notification.unread && (
                      <div className="absolute left-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-gradient-to-br from-winalia-rose to-winalia-violet shadow-md shadow-winalia-rose/50" />
                    )}

                    <div className="flex items-start gap-3">
                      <div className="min-w-0 flex-1 pl-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold text-gray-900 transition-colors group-hover:text-winalia-violet dark:text-white dark:group-hover:text-winalia-rose">
                            {notification.title}
                          </p>
                          {notification.type === 'success' && (
                            <span className="flex-shrink-0 rounded-lg bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-emerald-600 shadow-sm dark:from-emerald-500/20 dark:to-emerald-600/20 dark:text-emerald-400">
                              Win
                            </span>
                          )}
                          {notification.type === 'alert' && (
                            <span className="flex-shrink-0 rounded-lg bg-gradient-to-r from-amber-500/10 to-orange-500/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-amber-600 shadow-sm dark:from-amber-500/20 dark:to-orange-500/20 dark:text-amber-400">
                              Alert
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-600 dark:text-white/60">
                          {notification.description}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-gray-400 dark:text-white/40">
                            <Clock className="h-3 w-3" />
                            {notification.time}
                          </span>
                          {notification.unread && (
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                onMarkItemRead(notification.id);
                              }}
                              className="rounded-lg bg-gradient-to-r from-gray-100 to-gray-200 px-2.5 py-1 text-[10px] font-bold text-gray-700 shadow-sm transition-all hover:from-gray-200 hover:to-gray-300 hover:shadow dark:from-white/10 dark:to-white/5 dark:text-white/70 dark:hover:from-white/20 dark:hover:to-white/10"
                            >
                              Mark read
                            </motion.button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
