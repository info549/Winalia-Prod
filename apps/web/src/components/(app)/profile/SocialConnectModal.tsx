'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

const PROVIDERS = [
  {
    key: 'Twitch',
    label: 'Twitch',
    iconUrl: 'https://cdn.simpleicons.org/twitch/FFFFFF',
    bgColor: '#9146FF',
  },
  {
    key: 'Discord',
    label: 'Discord',
    iconUrl: 'https://cdn.simpleicons.org/discord/FFFFFF',
    bgColor: '#5865F2',
  },
  {
    key: 'YouTube',
    label: 'YouTube',
    iconUrl: 'https://cdn.simpleicons.org/youtube/FFFFFF',
    bgColor: '#FF0000',
  },
  {
    key: 'TikTok',
    label: 'TikTok',
    iconUrl: 'https://cdn.simpleicons.org/tiktok/FFFFFF',
    bgColor: '#000000',
  },
] as const;

const providerOAuthUrls: Record<string, string> = {
  Twitch: 'https://id.twitch.tv/oauth2/authorize',
  Discord: 'https://discord.com/api/oauth2/authorize',
  YouTube: 'https://accounts.google.com/o/oauth2/v2/auth',
  TikTok: 'https://www.tiktok.com/login',
};

type SocialConnectModalProps = {
  onClose: () => void;
  onConnect: (provider: string) => void;
  onDisconnect?: (provider: string) => void;
  connectedProviders?: string[];
};

export default function SocialConnectModal({ onClose, onConnect, onDisconnect, connectedProviders = [] }: SocialConnectModalProps) {
  const variants = useAccessibleVariants();
  const [connecting, setConnecting] = useState<string | null>(null);
  const providerButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    providerButtonsRef.current = providerButtonsRef.current.slice(0, PROVIDERS.length);
  }, []);

  const handleArrowNav = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const { key } = event;
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(key)) return;
    const buttons = providerButtonsRef.current.filter(Boolean) as HTMLButtonElement[];
    if (!buttons.length) return;
    const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const delta = key === 'ArrowRight' || key === 'ArrowDown' ? 1 : -1;
    const nextIndex = currentIndex >= 0 ? (currentIndex + delta + buttons.length) % buttons.length : 0;
    event.preventDefault();
    buttons[nextIndex]?.focus();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Connect Social Accounts"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        variants={variants.fadeInUp(4)}
        initial="hidden"
        animate="visible"
        className="w-full max-w-2xl rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5 text-gray-900 shadow-[0_20px_45px_rgba(5,8,20,0.25)] dark:border-white/10 dark:bg-gradient-to-br dark:from-[#131b36] dark:via-[#0a0f1f] dark:to-[#050814] dark:text-white dark:shadow-[0_20px_45px_rgba(5,8,20,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white sm:text-lg">Connect Social Accounts</h3>
            <p className="mt-1 text-xs text-gray-600 dark:text-white/60 sm:text-sm">Link your socials and let others discover you.</p>
          </div>
          <button
            type="button"
            className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-200 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
            aria-label="Close social connect modal"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <motion.div
          variants={variants.staggerContainer}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="list"
          onKeyDown={handleArrowNav}
        >
          {PROVIDERS.map((provider, index) => {
            const isConnected = connectedProviders.includes(provider.key);
            const isConnecting = connecting === provider.key;
            return (
              <motion.div
                key={provider.key}
                variants={variants.fadeInUp(6 + index * 2)}
                role="listitem"
                className={`flex flex-col gap-4 rounded-xl border p-4 transition ${
                  isConnected
                    ? 'border-gray-200 bg-gray-50 text-gray-600 dark:border-white/5 dark:bg-white/5 dark:text-white/60'
                    : 'border-gray-200 bg-white text-gray-900 hover:-translate-y-1 hover:border-winalia-violet/40 hover:bg-gray-50 dark:border-white/10 dark:bg-white/0 dark:text-white dark:hover:border-white/30 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex flex-col items-center gap-2 text-center">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full shadow-sm"
                    style={{ backgroundColor: provider.bgColor }}
                  >
                    <img
                      src={provider.iconUrl}
                      alt={`${provider.label} logo`}
                      className="h-5 w-5"
                      loading="lazy"
                      aria-hidden
                    />
                  </div>
                  <span className="text-base font-semibold">{provider.label}</span>
                </div>
                <motion.button
                  type="button"
                  disabled={isConnecting}
                  ref={(el) => {
                    providerButtonsRef.current[index] = el;
                  }}
                  onClick={() => {
                    const url = providerOAuthUrls[provider.key];
                    if (url) {
                      // Optional: keep for consistency; no auth required.
                      window.open(url, '_blank');
                    }
                    setConnecting(provider.key);
                    if (isConnected) {
                      onDisconnect?.(provider.key);
                    } else {
                      onConnect(provider.key);
                      onClose();
                    }
                    setConnecting(null);
                  }}
                  whileHover={!isConnected && !isConnecting ? { scale: 1.03 } : undefined}
                  whileTap={!isConnected && !isConnecting ? { scale: 0.97 } : undefined}
                  aria-label={
                    isConnected
                      ? `${provider.label} already connected`
                      : isConnecting
                        ? `Connecting ${provider.label}`
                        : `Connect ${provider.label}`
                  }
                  className={`rounded-full px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-winalia-violet/60 ${
                    isConnected
                      ? 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-white'
                      : isConnecting
                        ? 'bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-white/70'
                        : 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-md hover:shadow-lg'
                  }`}
                >
                  {isConnected ? 'Disconnect' : isConnecting ? 'Connecting…' : 'Connect'}
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}
