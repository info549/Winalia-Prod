"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { useModalFocusTrap } from "@/hooks/ui/useModalFocusTrap";
import { useEscapeKey } from "@/hooks/ui/useEscapeKey";
import { useAuth } from "@/context/AuthContext";
import { useDropdown } from "@/context/DropdownContext";
import { useNotifications } from "@/hooks/data/useNotifications";
import { Bell, X, CheckCheck, Zap } from "lucide-react";
import { notificationTypeConfig, categoryConfig, timeAgo, getNotificationLink } from "./notifHelpers";
import type { NotificationCategory } from "@/types/notifications";

const DROPDOWN_ID = 'notifications';

const getPriorityBadge = (priority: string) => {
  switch (priority) {
    case 'critical':
      return 'bg-red-500 text-white';
    case 'high':
      return 'bg-orange-500 text-white';
    case 'medium':
      return 'bg-yellow-500 text-white';
    default:
      return '';
  }
};

export default function NotificationDropdown() {
  const { user } = useAuth();
  const { notifications, unreadCount, categoryCount, filter, setFilter, markRead, markAllRead } = useNotifications({ userId: user?.id ?? "" });
  const { isDropdownOpen, openDropdown, closeDropdown } = useDropdown();
  const isOpen = isDropdownOpen(DROPDOWN_ID);
  const ref = useRef<HTMLDivElement>(null);
  useModalFocusTrap(ref, isOpen);
  useEscapeKey(isOpen, closeDropdown);
  const close = closeDropdown;
  const toggle = () => isOpen ? closeDropdown() : openDropdown(DROPDOWN_ID);

  const categories: (NotificationCategory | 'all')[] = ['all', 'system', 'users', 'financial', 'kyc', 'support', 'gaming', 'shop', 'blog'];

  return (
    <div className="relative">
      <button className="relative dropdown-toggle flex items-center justify-center text-gray-500 transition-colors bg-white border border-gray-200 rounded-full hover:text-gray-700 h-11 w-11 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white" onClick={toggle} aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}>
        {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 z-10 flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-error-500 text-white text-[10px] font-bold px-1 ring-2 ring-white dark:ring-gray-900 animate-pulse">{unreadCount > 99 ? "99+" : unreadCount}</span>}
        <Bell className="w-5 h-5" />
      </button>
      <Dropdown isOpen={isOpen} onClose={close} dropdownId={DROPDOWN_ID} className="absolute -right-[240px] mt-[17px] flex h-[580px] w-[420px] flex-col rounded-2xl border border-gray-200 bg-white p-0 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900 sm:w-[440px] lg:right-0">
        <div ref={ref} className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-gray-100 dark:border-gray-800">
            <div>
              <h5 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h5>
              <p className="text-xs text-gray-500 mt-0.5">{unreadCount > 0 ? `${unreadCount} unread` : "All caught up! 🎉"}</p>
            </div>
            <button onClick={close} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Close">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Category Filters */}
          <div className="px-3 py-3 border-b border-gray-100 dark:border-gray-800 overflow-x-auto">
            <div className="flex gap-1.5 min-w-max">
              {categories.map((cat) => {
                const isActive = filter === cat;
                const count = cat === 'all' ? unreadCount : categoryCount[cat as NotificationCategory];
                const config = cat === 'all' ? null : categoryConfig[cat as NotificationCategory];
                const Icon = config?.icon || Bell;
                
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat as any)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-brand-500 text-white shadow-sm'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {config && <Icon className="w-3.5 h-3.5" />}
                    <span className="capitalize">{cat}</span>
                    {count > 0 && (
                      <span className={`inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-brand-500 text-white'
                      }`}>
                        {count > 9 ? '9+' : count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mark All Read */}
          {unreadCount > 0 && (
            <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800">
              <button onClick={markAllRead} className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors">
                <CheckCheck className="w-3.5 h-3.5" />
                Mark all as read
              </button>
            </div>
          )}

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full px-4">
                <Bell className="w-12 h-12 text-gray-200 dark:text-gray-700 mb-3" />
                <p className="text-sm font-medium text-gray-900 dark:text-white">No notifications</p>
                <p className="text-xs text-gray-500 mt-1">You're all caught up!</p>
              </div>
            ) : (
              <ul className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {notifications.map(n => {
                  const config = notificationTypeConfig[n.type];
                  const Icon = config.icon;
                  const priorityBadge = getPriorityBadge(n.priority);
                  
                  return (
                    <li key={n.id}>
                      <Link 
                        href={getNotificationLink(n.type, n.metadata)} 
                        onClick={() => { markRead(n.id); close(); }} 
                        className={`flex gap-3 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-white/5 transition-all group relative ${
                          !n.isRead ? "bg-gradient-to-r from-brand-50/50 to-transparent dark:from-brand-500/10 dark:to-transparent" : ""
                        }`}
                      >
                        {/* Priority Indicator */}
                        {(n.priority === 'critical' || n.priority === 'high') && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 to-orange-500" />
                        )}
                        
                        {/* Icon */}
                        <span className={`flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl ${config.color} group-hover:scale-105 transition-transform relative`}>
                          <Icon className="w-5 h-5" />
                          {n.priority === 'critical' && (
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                          )}
                        </span>
                        
                        {/* Content */}
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm text-gray-900 dark:text-white leading-snug font-medium mb-1">
                            {n.title}
                          </span>
                          <span className="block text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-2">
                            {n.message}
                          </span>
                          <span className="flex items-center gap-2 flex-wrap text-xs text-gray-400">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-md font-medium ${config.color}`}>
                              {config.label}
                            </span>
                            {priorityBadge && (
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${priorityBadge}`}>
                                <Zap className="w-2.5 h-2.5" />
                                {n.priority.toUpperCase()}
                              </span>
                            )}
                            <span className="w-1 h-1 rounded-full bg-gray-300" />
                            <span>{timeAgo(n.createdAt)}</span>
                            {!n.isRead && (
                              <span className="ml-auto w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                            )}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </Dropdown>
    </div>
  );
}
