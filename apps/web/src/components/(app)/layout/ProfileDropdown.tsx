'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  Crown,
  Gamepad2,
  Gift,
  LogOut,
  Settings,
  Trophy,
} from 'lucide-react';
import { useDropdown } from '@/context/DropdownContext';

const DROPDOWN_ID = 'profile';

export type ProfileDropdownProps = {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
  userInitials?: string;
  userAvatar?: string;
};

export function ProfileDropdown({
  isOpen: externalIsOpen,
  onClose: externalOnClose,
  onToggle: externalOnToggle,
  userInitials = 'AJ',
  userAvatar,
}: ProfileDropdownProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isDropdownOpen, openDropdown, closeDropdown } = useDropdown();
  const isOpen = isDropdownOpen(DROPDOWN_ID);
  const onClose = closeDropdown;
  const onToggle = () => isOpen ? closeDropdown() : openDropdown(DROPDOWN_ID);

  const handleLogout = () => {
    // TODO: Call Supabase auth signOut
    // await supabase.auth.signOut();
    onClose();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={onToggle}
        data-dropdown-toggle
        className={`flex h-8 w-8 items-center justify-center rounded-full border bg-gradient-to-br from-winalia-violet to-winalia-rose text-xs font-semibold text-white shadow-lg shadow-black/20 transition sm:h-10 sm:w-10 sm:text-sm ${
          isOpen ? 'border-white/40 ring-2 ring-winalia-violet/50' : 'border-white/10 hover:border-white/30'
        }`}
        aria-label="Profile menu"
      >
        {userInitials}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            data-dropdown-content
            data-dropdown-id={DROPDOWN_ID}
            className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-gray-200 bg-white/95 p-3 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-[#0d1220]/95"
          >
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }} className="mb-3">
              <Link
                href="/profile"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose text-sm font-bold text-white shadow-lg">
                  {userInitials}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">My Profile</p>
                  <p className="text-xs text-gray-500 dark:text-white/50">View your profile</p>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400 dark:text-white/40" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="mb-3 space-y-1"
            >
              {[
                { label: 'Premium', href: '/premium', icon: Crown, iconColor: 'text-winalia-rose' },
                { label: 'Battle Pass', href: '/profile/battle-pass', icon: Trophy, iconColor: 'text-amber-500' },
                { label: 'Referrals', href: '/profile/referrals', icon: Gift, iconColor: 'text-winalia-violet' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:text-white/80 dark:hover:bg-white/5"
                >
                  <item.icon className={`h-5 w-5 ${item.iconColor}`} />
                  {item.label}
                </Link>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-3 space-y-1"
            >
              {[
                { label: 'My Matches', href: '/profile/matches', icon: Gamepad2 },
                { label: 'Account', href: '/settings/account', icon: Settings },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:text-white/80 dark:hover:bg-white/5"
                >
                  <item.icon className="h-5 w-5 text-winalia-violet" />
                  {item.label}
                </Link>
              ))}
            </motion.div>

            <div className="my-3 h-px bg-gray-200 dark:bg-white/10" />

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-white/80 dark:hover:bg-red-500/10 dark:hover:text-red-400"
              >
                <LogOut className="h-5 w-5" />
                Logout
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}