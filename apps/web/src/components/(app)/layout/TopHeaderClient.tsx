'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import type { HeaderNotification, HeaderNotificationCategory } from '@/data/mocks/headerMocks';
import { headerNotificationSeed } from '@/data/mocks/headerMocks';
import { getNotifications, markNotificationRead, markAllNotificationsRead } from '@/lib/(app)/notifications/service';

import PlayNowModal from '@/components/(app)/shared-modals/PlayNowModal';
import DepositModal from '@/components/(app)/wallet/DepositModal';
import WithdrawModal from '@/components/(app)/wallet/WithdrawModal';
import ThemeSwitcher from '@/components/(app)/layout/ThemeSwitcher';
import { NotificationsDropdown } from '@/components/(app)/layout/NotificationsDropdown';
import { SearchBar } from '@/components/(app)/layout/SearchBar';
import { ProfileDropdown } from '@/components/(app)/layout/ProfileDropdown';
import { WalletCard } from '@/components/(app)/layout/WalletCard';
import { useWalletBalance } from '@/hooks/useWalletBalance';

type DropdownFilter = HeaderNotificationCategory;

export type TopHeaderClientProps = {
  pathname: string;
  unreadCount: number;
  onToggleSidebar?: () => void;
};

export default function TopHeaderClient({ pathname, unreadCount, onToggleSidebar }: TopHeaderClientProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [headerNotifications, setHeaderNotifications] = useState<HeaderNotification[]>([]);
  const [notificationsLoading, setNotificationsLoading] = useState(true);
  const [notificationsError, setNotificationsError] = useState<string | null>(null);
  
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [playNowOpen, setPlayNowOpen] = useState(false);
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  
  // Real wallet data from Supabase
  const { balance: walletBalance, snipeTokens, loading: walletLoading } = useWalletBalance();

  // Fetch notifications on mount and when notifications dropdown opens
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setNotificationsLoading(true);
        const data = await getNotifications();
        
        if (data.notifications) {
          // Transform to match HeaderNotification type
          const transformedNotifications = data.notifications.map((notif, index) => ({
            id: index + 1,
            title: notif.title,
            description: notif.description,
            category: notif.type === 'success' ? 'wins' : 
                     notif.type === 'alert' ? 'alerts' : 'activity' as HeaderNotificationCategory,
            unread: notif.unread,
            time: notif.time,
            type: notif.type === 'warning' || notif.type === 'error' ? 'alert' : 
                  notif.type as 'success' | 'alert' | 'info',
          }));
          
          setHeaderNotifications(transformedNotifications);
        }
        
        setNotificationsError(data.error || null);
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
        setNotificationsError('Failed to load notifications');
        // Fallback to mock data
        setHeaderNotifications(headerNotificationSeed);
      } finally {
        setNotificationsLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const markAllDropdownRead = async () => {
    try {
      await markAllNotificationsRead();
      setHeaderNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
    }
  };

  const markDropdownItemRead = async (id: number) => {
    try {
      // Find the notification by id and get its index
      const notificationIndex = headerNotifications.findIndex(n => n.id === id);
      if (notificationIndex === -1) return;
      
      // For now, just update local state since we don't have a direct API for single notification
      // In a real implementation, you'd need to track the real notification ID
      setHeaderNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, unread: false } : item)));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  useEffect(() => {
    setNotificationsOpen(false);
    setSearchOpen(false);
    setProfileOpen(false);
    setDepositOpen(false);
    setWithdrawOpen(false);
    setDepositAmount('');
    setWithdrawAmount('');
  }, [pathname]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-30 border-b border-transparent bg-white/80 shadow-sm backdrop-blur-md dark:border-white/[0.06] dark:bg-[#05060a]/85 dark:shadow-[0_1px_12px_rgba(0,0,0,0.35)]"
      >
        <div className="px-3 py-2 sm:px-4 sm:py-3 lg:px-6">
          {/* ── Desktop layout (≥ md): single row ── */}
          <div className="hidden md:flex md:items-center md:gap-3">
            {/* Left: sidebar toggle + logo + play now */}
            <div className="flex flex-1 items-center gap-2">
              <button
                onClick={onToggleSidebar}
                className="shrink-0 rounded-full border border-gray-200 bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 dark:border-white/10 dark:bg-transparent dark:text-slate-200 dark:hover:bg-white/5 lg:hidden"
                aria-label="Toggle sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link
                href="/dashboard"
                prefetch={true}
                className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-lg dark:border-white/10 dark:bg-gradient-to-br dark:from-[#1c1f33] dark:to-[#090b16] dark:shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
                aria-label="Go to Winalia home"
              >
                <Image src="/images/logo-icon.png" alt="Winalia logo" width={28} height={28} className="h-7 w-7" />
              </Link>

              <motion.button
                onClick={() => setPlayNowOpen(true)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="ml-6 lg:ml-14 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-bold text-white shadow-lg shadow-winalia-violet/30 transition-all hover:shadow-xl hover:shadow-winalia-rose/40"
              >
                Play Now
              </motion.button>
            </div>

            {/* Center: wallet */}
            <div className="flex flex-none items-center justify-center gap-2">
              <WalletCard
                snipesBalance={snipeTokens}
                walletBalance={walletBalance}
                onOpenDeposit={() => setDepositOpen(true)}
                onOpenWithdraw={() => setWithdrawOpen(true)}
              />
            </div>

            {/* Right: theme + search + notifications + profile */}
            <div className="flex flex-1 items-center justify-end gap-2">
              <ThemeSwitcher />

              <SearchBar
                isOpen={searchOpen}
                onToggle={() => setSearchOpen(true)}
                onClose={() => setSearchOpen(false)}
              />

              <NotificationsDropdown
                isOpen={notificationsOpen}
                onClose={() => setNotificationsOpen(false)}
                onOpen={() => setNotificationsOpen(true)}
                unreadCount={unreadCount}
                notifications={headerNotifications}
                onMarkAllRead={markAllDropdownRead}
                onMarkItemRead={markDropdownItemRead}
              />

              <ProfileDropdown
                isOpen={profileOpen}
                onClose={() => setProfileOpen(false)}
                onToggle={() => setProfileOpen((prev) => !prev)}
                userInitials="AJ"
              />
            </div>
          </div>

          {/* ── Mobile layout (< md): single row ── */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Left: logo */}
            <Link
              href="/dashboard"
              prefetch={true}
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white shadow-lg dark:border-white/10 dark:bg-gradient-to-br dark:from-[#1c1f33] dark:to-[#090b16] dark:shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
              aria-label="Go to Winalia home"
            >
              <Image src="/images/logo-icon.png" alt="Winalia logo" width={28} height={28} className="h-5 w-5" />
            </Link>

            {/* Center: wallet */}
            <div className="flex flex-1 justify-center">
              <WalletCard
                snipesBalance={snipeTokens}
                walletBalance={walletBalance}
                onOpenDeposit={() => setDepositOpen(true)}
                onOpenWithdraw={() => setWithdrawOpen(true)}
              />
            </div>

            {/* Right: theme + notifications + profile */}
            <div className="flex shrink-0 items-center gap-1.5">
              <ThemeSwitcher />

              <NotificationsDropdown
                isOpen={notificationsOpen}
                onClose={() => setNotificationsOpen(false)}
                onOpen={() => setNotificationsOpen(true)}
                unreadCount={unreadCount}
                notifications={headerNotifications}
                onMarkAllRead={markAllDropdownRead}
                onMarkItemRead={markDropdownItemRead}
              />

              <ProfileDropdown
                isOpen={profileOpen}
                onClose={() => setProfileOpen(false)}
                onToggle={() => setProfileOpen((prev) => !prev)}
                userInitials="AJ"
              />
            </div>
          </div>
        </div>
      </header>
      
      <PlayNowModal
        open={playNowOpen}
        onClose={() => setPlayNowOpen(false)}
      />

      <DepositModal
        isOpen={depositOpen}
        onClose={() => { setDepositOpen(false); setDepositAmount(''); }}
        amount={depositAmount}
        onAmountChange={setDepositAmount}
      />

      <WithdrawModal
        isOpen={withdrawOpen}
        onClose={() => { setWithdrawOpen(false); setWithdrawAmount(''); }}
        amount={withdrawAmount}
        onAmountChange={setWithdrawAmount}
        availableBalance={walletBalance}
        paymentMethods={[]} // TODO: Fetch payment methods from wallet
      />
    </>
  );
}