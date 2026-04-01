'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import DecorationPreview, { type DecorationVariant } from '@/components/(app)/shop/DecorationPreview';
import SocialConnectModal from '@/components/(app)/profile/SocialConnectModal';
import NameColorModal from '@/components/(app)/profile/NameColorModal';
import AvatarModal from '@/components/(app)/profile/AvatarModal';
import DecorationModal from '@/components/(app)/profile/DecorationModal';
import AnimatedDropdown from '@/components/(app)/profile/AnimatedDropdown';
import ProfileCard from '@/components/(app)/profile/ProfileCard';
import { useProfileContext } from '@/components/(app)/profile/ProfileContext';

const WORLD_COUNTRIES = [
  { name: 'Afghanistan', flag: '🇦🇫' },
  { name: 'Albania', flag: '🇦🇱' },
  { name: 'Algeria', flag: '🇩🇿' },
  { name: 'Andorra', flag: '🇦🇩' },
  { name: 'Angola', flag: '🇦🇴' },
  { name: 'Antigua and Barbuda', flag: '🇦🇬' },
  { name: 'Argentina', flag: '🇦🇷' },
  { name: 'Armenia', flag: '🇦🇲' },
  { name: 'Australia', flag: '🇦�' },
  { name: 'Austria', flag: '🇦�' },
  { name: 'Azerbaijan', flag: '🇦🇿' },
  { name: 'Bahamas', flag: '🇧🇸' },
  { name: 'Bahrain', flag: '🇧🇭' },
  { name: 'Bangladesh', flag: '🇧🇩' },
  { name: 'Barbados', flag: '🇧🇧' },
  { name: 'Belarus', flag: '🇧🇾' },
  { name: 'Belgium', flag: '🇧🇪' },
  { name: 'Belize', flag: '🇧🇿' },
  { name: 'Benin', flag: '🇧🇯' },
  { name: 'Bhutan', flag: '🇧🇹' },
  { name: 'Bolivia', flag: '🇧🇴' },
  { name: 'Bosnia and Herzegovina', flag: '🇧🇦' },
  { name: 'Botswana', flag: '🇧🇼' },
  { name: 'Brazil', flag: '🇧🇷' },
  { name: 'Brunei', flag: '🇧🇳' },
  { name: 'Bulgaria', flag: '🇧🇬' },
  { name: 'Burkina Faso', flag: '🇧🇫' },
  { name: 'Burundi', flag: '🇧🇮' },
  { name: 'Cabo Verde', flag: '🇨🇻' },
  { name: 'Cambodia', flag: '🇰🇭' },
  { name: 'Cameroon', flag: '🇨🇲' },
  { name: 'Canada', flag: '🇨🇦' },
  { name: 'Central African Republic', flag: '🇨🇫' },
  { name: 'Chad', flag: '🇹🇩' },
  { name: 'Chile', flag: '🇨🇱' },
  { name: 'China', flag: '🇨�' },
  { name: 'Colombia', flag: '🇨🇴' },
  { name: 'Comoros', flag: '🇰🇲' },
  { name: 'Congo (Republic of the)', flag: '🇨�' },
  { name: 'Congo (Democratic Republic of the)', flag: '🇨🇩' },
  { name: 'Costa Rica', flag: '🇨🇷' },
  { name: "Côte d'Ivoire", flag: '🇨🇮' },
  { name: 'Croatia', flag: '🇭🇷' },
  { name: 'Cuba', flag: '🇨🇺' },
  { name: 'Cyprus', flag: '🇨🇾' },
  { name: 'Czechia', flag: '🇨🇿' },
  { name: 'Denmark', flag: '🇩🇰' },
  { name: 'Djibouti', flag: '🇩🇯' },
  { name: 'Dominica', flag: '🇩🇲' },
  { name: 'Dominican Republic', flag: '🇩🇴' },
  { name: 'Ecuador', flag: '🇪🇨' },
  { name: 'Egypt', flag: '🇪🇬' },
  { name: 'El Salvador', flag: '🇸🇻' },
  { name: 'Equatorial Guinea', flag: '🇬🇶' },
  { name: 'Eritrea', flag: '🇪🇷' },
  { name: 'Estonia', flag: '🇪🇪' },
  { name: 'Eswatini', flag: '🇸🇿' },
  { name: 'Ethiopia', flag: '🇪🇹' },
  { name: 'Fiji', flag: '🇫🇯' },
  { name: 'Finland', flag: '🇫🇮' },
  { name: 'France', flag: '🇫🇷' },
  { name: 'Gabon', flag: '🇬🇦' },
  { name: 'Gambia', flag: '🇬🇲' },
  { name: 'Georgia', flag: '🇬🇪' },
  { name: 'Germany', flag: '🇩🇪' },
  { name: 'Ghana', flag: '🇬🇭' },
  { name: 'Greece', flag: '🇬🇷' },
  { name: 'Grenada', flag: '🇬🇩' },
  { name: 'Guatemala', flag: '🇬🇹' },
  { name: 'Guinea', flag: '🇬🇳' },
  { name: 'Guinea-Bissau', flag: '🇬🇼' },
  { name: 'Guyana', flag: '🇬🇾' },
  { name: 'Haiti', flag: '🇭🇹' },
  { name: 'Honduras', flag: '🇭🇳' },
  { name: 'Hungary', flag: '🇭🇺' },
  { name: 'Iceland', flag: '🇮🇸' },
  { name: 'India', flag: '🇮🇳' },
  { name: 'Indonesia', flag: '🇮🇩' },
  { name: 'Iran', flag: '🇮🇷' },
  { name: 'Iraq', flag: '🇮🇶' },
  { name: 'Ireland', flag: '🇮🇪' },
  { name: 'Israel', flag: '🇮🇱' },
  { name: 'Italy', flag: '🇮🇹' },
  { name: 'Jamaica', flag: '🇯🇲' },
  { name: 'Japan', flag: '🇯🇵' },
  { name: 'Jordan', flag: '🇯🇴' },
  { name: 'Kazakhstan', flag: '🇰🇿' },
  { name: 'Kenya', flag: '🇰🇪' },
  { name: 'Kiribati', flag: '🇰🇮' },
  { name: 'Kuwait', flag: '🇰🇼' },
  { name: 'Kyrgyzstan', flag: '🇰🇬' },
  { name: 'Laos', flag: '🇱🇦' },
  { name: 'Latvia', flag: '🇱🇻' },
  { name: 'Lebanon', flag: '🇱🇧' },
  { name: 'Lesotho', flag: '🇱🇸' },
  { name: 'Liberia', flag: '🇱🇷' },
  { name: 'Libya', flag: '🇱🇾' },
  { name: 'Liechtenstein', flag: '🇱🇮' },
  { name: 'Lithuania', flag: '🇱🇹' },
  { name: 'Luxembourg', flag: '🇱🇺' },
  { name: 'Madagascar', flag: '🇲🇬' },
  { name: 'Malawi', flag: '🇲🇼' },
  { name: 'Malaysia', flag: '🇲🇾' },
  { name: 'Maldives', flag: '🇲🇻' },
  { name: 'Mali', flag: '🇲🇱' },
  { name: 'Malta', flag: '🇲🇹' },
  { name: 'Marshall Islands', flag: '🇲🇭' },
  { name: 'Mauritania', flag: '🇲🇷' },
  { name: 'Mauritius', flag: '🇲🇺' },
  { name: 'Mexico', flag: '🇲🇽' },
  { name: 'Micronesia', flag: '🇫🇲' },
  { name: 'Moldova', flag: '🇲🇩' },
  { name: 'Monaco', flag: '🇲🇨' },
  { name: 'Mongolia', flag: '🇲🇳' },
  { name: 'Montenegro', flag: '🇲🇪' },
  { name: 'Morocco', flag: '🇲🇦' },
  { name: 'Mozambique', flag: '🇲🇿' },
  { name: 'Myanmar', flag: '🇲🇲' },
  { name: 'Namibia', flag: '🇳🇦' },
  { name: 'Nauru', flag: '🇳🇷' },
  { name: 'Nepal', flag: '🇳🇵' },
  { name: 'Netherlands', flag: '🇳🇱' },
  { name: 'New Zealand', flag: '🇳🇿' },
  { name: 'Nicaragua', flag: '🇳🇮' },
  { name: 'Niger', flag: '🇳🇪' },
  { name: 'Nigeria', flag: '🇳🇬' },
  { name: 'North Korea', flag: '🇰🇵' },
  { name: 'North Macedonia', flag: '🇲🇰' },
  { name: 'Norway', flag: '🇳🇴' },
  { name: 'Oman', flag: '🇴🇲' },
  { name: 'Pakistan', flag: '🇵🇰' },
  { name: 'Palau', flag: '🇵🇼' },
  { name: 'Panama', flag: '🇵🇦' },
  { name: 'Papua New Guinea', flag: '🇵🇬' },
  { name: 'Paraguay', flag: '🇵🇾' },
  { name: 'Peru', flag: '🇵🇪' },
  { name: 'Philippines', flag: '🇵🇭' },
  { name: 'Poland', flag: '🇵🇱' },
  { name: 'Portugal', flag: '🇵🇹' },
  { name: 'Qatar', flag: '🇶🇦' },
  { name: 'Romania', flag: '🇷🇴' },
  { name: 'Russia', flag: '🇷🇺' },
  { name: 'Rwanda', flag: '🇷🇼' },
  { name: 'Saint Kitts and Nevis', flag: '🇰🇳' },
  { name: 'Saint Lucia', flag: '🇱🇨' },
  { name: 'Saint Vincent and the Grenadines', flag: '🇻🇨' },
  { name: 'Samoa', flag: '🇼🇸' },
  { name: 'San Marino', flag: '🇸🇲' },
  { name: 'Sao Tome and Principe', flag: '🇸🇹' },
  { name: 'Saudi Arabia', flag: '🇸🇦' },
  { name: 'Senegal', flag: '🇸🇳' },
  { name: 'Serbia', flag: '🇷🇸' },
  { name: 'Seychelles', flag: '🇸🇨' },
  { name: 'Sierra Leone', flag: '🇸🇱' },
  { name: 'Singapore', flag: '🇸🇬' },
  { name: 'Slovakia', flag: '🇸🇰' },
  { name: 'Slovenia', flag: '🇸🇮' },
  { name: 'Solomon Islands', flag: '🇸🇧' },
  { name: 'Somalia', flag: '🇸🇴' },
  { name: 'South Africa', flag: '🇿🇦' },
  { name: 'South Korea', flag: '🇰🇷' },
  { name: 'South Sudan', flag: '🇸🇸' },
  { name: 'Spain', flag: '🇪🇸' },
  { name: 'Sri Lanka', flag: '🇱🇰' },
  { name: 'Sudan', flag: '🇸🇩' },
  { name: 'Suriname', flag: '🇸🇷' },
  { name: 'Sweden', flag: '🇸🇪' },
  { name: 'Switzerland', flag: '🇨🇭' },
  { name: 'Syria', flag: '🇸🇾' },
  { name: 'Taiwan', flag: '🇹🇼' },
  { name: 'Tajikistan', flag: '🇹🇯' },
  { name: 'Tanzania', flag: '🇹🇿' },
  { name: 'Thailand', flag: '🇹🇭' },
  { name: 'Timor-Leste', flag: '🇹🇱' },
  { name: 'Togo', flag: '🇹🇬' },
  { name: 'Tonga', flag: '🇹🇴' },
  { name: 'Trinidad and Tobago', flag: '🇹🇹' },
  { name: 'Tunisia', flag: '🇹🇳' },
  { name: 'Turkey', flag: '🇹🇷' },
  { name: 'Turkmenistan', flag: '🇹🇲' },
  { name: 'Tuvalu', flag: '🇹🇻' },
  { name: 'Uganda', flag: '🇺🇬' },
  { name: 'Ukraine', flag: '🇺🇦' },
  { name: 'United Arab Emirates', flag: '🇦🇪' },
  { name: 'United Kingdom', flag: '🇬🇧' },
  { name: 'United States', flag: '🇺🇸' },
  { name: 'Uruguay', flag: '🇺🇾' },
  { name: 'Uzbekistan', flag: '🇺🇿' },
  { name: 'Vanuatu', flag: '🇻🇺' },
  { name: 'Vatican City', flag: '🇻🇦' },
  { name: 'Venezuela', flag: '🇻🇪' },
  { name: 'Vietnam', flag: '🇻🇳' },
  { name: 'Yemen', flag: '🇾🇪' },
  { name: 'Zambia', flag: '🇿🇲' },
  { name: 'Zimbabwe', flag: '🇿�' },
];

const SOCIAL_PROVIDERS = [
  { name: 'Discord', label: 'Discord', iconUrl: 'https://cdn.simpleicons.org/discord/FFFFFF', bgColor: '#5865F2' },
  { name: 'Twitch', label: 'Twitch', iconUrl: 'https://cdn.simpleicons.org/twitch/FFFFFF', bgColor: '#9146FF' },
  { name: 'YouTube', label: 'YouTube', iconUrl: 'https://cdn.simpleicons.org/youtube/FFFFFF', bgColor: '#FF0000' },
  { name: 'TikTok', label: 'TikTok', iconUrl: 'https://cdn.simpleicons.org/tiktok/FFFFFF', bgColor: '#000000' },
  { name: 'Instagram', label: 'Instagram', iconUrl: 'https://cdn.simpleicons.org/instagram/FFFFFF', bgColor: '#E4405F' },
] as const;

const PLATFORM_OPTIONS = ['PC', 'Console', 'Mobile', 'Cloud'];
const REGION_OPTIONS = ['EU', 'NAE', 'NAW', 'Asia', 'Oceania', 'South America', 'Middle East', 'Africa'];

import type { UserProfile } from '@/types/profile';

type ProfileOverviewProps = {
  profile: UserProfile;
};

const PROFILE_DECORATION_OPTIONS: { id: string; label: string; variant: DecorationVariant; price: number }[] = [
  { id: 'aurora', label: 'Aurora Orbit', variant: 'aurora-orbit', price: 640 },
  { id: 'electric', label: 'Electric Storm', variant: 'electric-storm', price: 610 },
  { id: 'ember', label: 'Ember Core', variant: 'ember-core', price: 600 },
  { id: 'ocean', label: 'Ocean Tide', variant: 'ocean-tide', price: 630 },
];

export default function ProfileOverview({ profile }: ProfileOverviewProps) {
  const {
    avatarUrl,
    displayName,
    countryFlag: displayFlag,
    epicUsername,
    socials = [],
  } = profile;
  
  // Derive epicConnected from whether epicUsername exists and is valid
  const epicConnected = Boolean(epicUsername && epicUsername.trim().length > 0);
  
  const variants = useAccessibleVariants();
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [flagMenuOpen, setFlagMenuOpen] = useState(false);
  const [flagSearch, setFlagSearch] = useState('');
  const [socialModalOpen, setSocialModalOpen] = useState(false);
  const [nameColorModalOpen, setNameColorModalOpen] = useState(false);
  const sanitizedSocials = useMemo(
    () => socials.filter((s) => s.provider.toLowerCase() !== 'twitter'),
    [socials]
  );
  const [connectedSocials, setConnectedSocials] = useState(() => sanitizedSocials);
  const [epicModalOpen, setEpicModalOpen] = useState(false);
  const [decorationModalOpen, setDecorationModalOpen] = useState(false);
  const [selectedDecoration, setSelectedDecoration] = useState<DecorationVariant>('aurora-orbit');
  const { avatar, setAvatar, countryFlag, setCountryFlag, displayName: contextDisplayName, setDisplayName } = useProfileContext();
  const currentAvatar = avatar ?? avatarUrl;
  const selectedFlag = countryFlag ?? displayFlag;
  const profileDisplayName = contextDisplayName ?? displayName;
  const [preferredPlatform, setPreferredPlatform] = useState(PLATFORM_OPTIONS[0]);
  const [preferredRegion, setPreferredRegion] = useState(REGION_OPTIONS[0]);
  const [platformMenuOpen, setPlatformMenuOpen] = useState(false);
  const [regionMenuOpen, setRegionMenuOpen] = useState(false);
  const [epicLinkedState, setEpicLinkedState] = useState(epicConnected);
  const [epicUsernameState, setEpicUsernameState] = useState(
    epicConnected && epicUsername ? epicUsername : ''
  );
  const [epicAccountId, setEpicAccountId] = useState(
    epicConnected && epicUsername
      ? `ID-${epicUsername.replace(/\s+/g, '').slice(0, 8)}`
      : ''
  );
  const epicLinked = epicLinkedState;

  const avatarOptions = useMemo(
    () => [
      'Legendary/Drake.png',
      'Legendary/Messi.png',
      'Legendary/Eminem.png',
      'Legendary/McGregor.png',
      'Legendary/Neymar.png',
      'Legendary/LebronJames.png',
      'Legendary/Holland.png',
      'Legendary/Statham.png',
      'Legendary/Shakira.png',
      'Legendary/Einstein.png',
      'Legendary/Brady.png',
      'Legendary/Jake Paul.png',
      'Legendary/Kendrick Lamar.png',
      'Legendary/Dicaprio.png',
      'Legendary/Stark.png',
      'Legendary/Murphy.png',
    ],
    [],
  );

  useEffect(() => {
    if (!avatar && avatarUrl) {
      setAvatar(avatarUrl);
    }
  }, [avatar, avatarUrl, setAvatar]);

  useEffect(() => {
    if (!countryFlag && displayFlag) {
      setCountryFlag(displayFlag);
    }
  }, [countryFlag, displayFlag, setCountryFlag]);

  useEffect(() => {
    if (!flagMenuOpen) {
      setFlagSearch('');
    }
  }, [flagMenuOpen]);

  const filteredCountries = useMemo(() => {
    const term = flagSearch.trim().toLowerCase();
    if (!term) return WORLD_COUNTRIES;
    return WORLD_COUNTRIES.filter((country) => country.name.toLowerCase().includes(term));
  }, [flagSearch]);

  useEffect(() => {
    const linked = Boolean(epicConnected && epicUsername && epicUsername.trim().length > 0 && epicUsername !== 'Add your Epic username');
    setEpicLinkedState(linked);
    if (linked && epicUsername) {
      setEpicUsernameState(epicUsername);
    }
  }, [epicConnected, epicUsername]);

  const displayEpicName = epicLinked
    ? epicUsernameState || epicUsername || 'Epic Games Account'
    : 'Add your Epic username';

  const generateEpicId = () => `ID-${Date.now().toString(36).slice(-6)}`;

  const handleConnectSocial = async (provider: string) => {
    const normalized = provider.charAt(0).toUpperCase() + provider.slice(1).toLowerCase();
    const accountName = `${normalized} account`;
    setConnectedSocials((prev) => {
      if (prev.some((item) => item.provider === normalized)) return prev;
      return [...prev, { provider: normalized, account: accountName }];
    });
    toast.success(`${normalized} connected`);
    setSocialModalOpen(false);
  };

  const handleDisconnectSocial = async (provider: string) => {
    const normalized = provider.charAt(0).toUpperCase() + provider.slice(1).toLowerCase();
    setConnectedSocials((prev) => prev.filter((item) => item.provider !== normalized));
    toast.success(`${normalized} disconnected`);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAvatarModalOpen(false);
      }
    };
    if (avatarModalOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [avatarModalOpen]);

  return (
    <motion.section
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-5 sm:space-y-6"
      aria-label="Profile overview"
    >
      {socialModalOpen && (
        <SocialConnectModal
          onClose={() => setSocialModalOpen(false)}
          connectedProviders={connectedSocials.map((s) => s.provider)}
          onConnect={handleConnectSocial}
          onDisconnect={handleDisconnectSocial}
        />
      )}

      <DecorationModal
        isOpen={decorationModalOpen}
        onClose={() => setDecorationModalOpen(false)}
        currentDecoration={selectedDecoration}
        decorationOptions={PROFILE_DECORATION_OPTIONS}
      />

      {nameColorModalOpen && (
        <NameColorModal
          onClose={() => setNameColorModalOpen(false)}
          onSave={(data) => {
            toast.success('Name color updated');
            setDisplayName(data.displayName);
            setNameColorModalOpen(false);
          }}
        />
      )}

      {epicModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reconnect Epic Games account"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onClick={() => setEpicModalOpen(false)}
        >
          <motion.div
            variants={variants.fadeInUp(4)}
            initial="hidden"
            animate="visible"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-gradient-to-br from-[#131b36] via-[#0a0f1f] to-[#050814] p-5 text-white shadow-[0_20px_45px_rgba(5,8,20,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold sm:text-lg">Reconnect Epic Games</h3>
                <p className="mt-1 text-xs text-white/60 sm:text-sm">
                  Re-authenticate to refresh your Epic Games connection.
                </p>
              </div>
              <button
                type="button"
                className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:bg-white/10"
                onClick={() => setEpicModalOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="space-y-3 text-sm text-white/80">
              <p>Connected as: <span className="font-semibold text-white">{displayEpicName}</span></p>
              {epicAccountId && <p>Epic Account ID: <span className="font-mono text-white">{epicAccountId}</span></p>}
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                className="w-full rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 sm:w-auto"
                onClick={() => setEpicModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="w-full rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:shadow-lg sm:w-auto"
                onClick={() => {
                  setEpicLinkedState(true);
                  setEpicUsernameState(displayEpicName || 'Epic Games Account');
                  setEpicAccountId((prev) => prev || generateEpicId());
                  if (typeof window !== 'undefined') {
                    window.open('https://www.epicgames.com/id/login', '_blank');
                  } else {
                    console.warn('Window not available');
                  }
                  setEpicModalOpen(false);
                }}
              >
                Reconnect Epic
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <AvatarModal
        isOpen={avatarModalOpen}
        onClose={() => setAvatarModalOpen(false)}
        onConfirm={(avatarUrl) => setAvatar(avatarUrl)}
        currentAvatar={currentAvatar || ''}
        avatarOptions={avatarOptions}
      />

      <motion.div 
        variants={variants.fadeInUp(8)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-gray-300 bg-gradient-to-br from-[#f2703f] via-[#b736eb] to-[#5b3df6] shadow-md dark:border-white/20"
              >
                {currentAvatar ? (
                  <Image
                    src={currentAvatar}
                    alt="Profile avatar"
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-2xl" aria-hidden>
                    🥷
                  </span>
                )}
                <span className="absolute inset-0 rounded-full ring-2 ring-gray-300 dark:ring-white/20" aria-hidden />
              </motion.div>
              <div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">Choose your avatar</p>
                <p className="text-sm text-gray-600 dark:text-white/70">Stand out with avatars you unlock as you play.</p>
              </div>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gray-200 px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
              onClick={() => setAvatarModalOpen(true)}
            >
              Change avatar
            </motion.button>
          </div>
        </section>
      </motion.div>

      <motion.div variants={variants.fadeInUp(10)}>
        <div className="grid gap-4 lg:grid-cols-2">
          <motion.section 
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="relative z-20 overflow-visible rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 text-center shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
          >
            <header className="mb-3 text-center sm:mb-4">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Country flag</h2>
            </header>
            <div className="relative z-20 mx-auto w-full max-w-sm overflow-visible">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
                aria-label="Select country flag"
                aria-expanded={flagMenuOpen}
                onClick={() => setFlagMenuOpen((open) => !open)}
              >
                <span className="text-2xl" aria-hidden>
                  {selectedFlag}
                </span>
                <span className="text-sm text-gray-600 dark:text-white/70">Choose your flag</span>
                <ChevronDown className="h-4 w-4 text-gray-500 dark:text-white/60" aria-hidden />
              </motion.button>
              {flagMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-50 mt-2 max-h-80 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#0c1022]"
                >
                  <div className="sticky top-0 z-10 border-b border-gray-200 bg-white p-2 dark:border-white/10 dark:bg-[#0c1022]">
                    <input
                      type="text"
                      autoFocus
                      value={flagSearch}
                      onChange={(e) => setFlagSearch(e.target.value)}
                      placeholder="Search countries..."
                      className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-winalia-violet focus:outline-none dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40"
                    />
                  </div>
                  <div className="max-h-72 overflow-auto p-1">
                    {filteredCountries.length === 0 ? (
                      <div className="py-4 text-center text-xs text-gray-500 dark:text-white/60">No countries found</div>
                    ) : (
                      filteredCountries.map((country) => (
                        <button
                          key={country.name}
                          type="button"
                          onClick={() => {
                            setCountryFlag(country.flag);
                            setFlagMenuOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-gray-100 dark:hover:bg-white/5 ${
                            selectedFlag === country.flag ? 'bg-gray-200 text-gray-900 dark:bg-white/10 dark:text-white' : 'text-gray-700 dark:text-white/80'
                          }`}
                        >
                          <span className="text-lg" aria-hidden>
                            {country.flag}
                          </span>
                          <span className="truncate">{country.name}</span>
                        </button>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.section>

          <motion.section 
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 text-center shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
          >
            <header className="mb-3 text-center sm:mb-4">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Display name</h2>
            </header>
            <div className="mx-auto w-full max-w-sm rounded-xl bg-gray-100 px-4 py-3 flex items-center justify-center gap-3 dark:bg-white/5">
              <span className="text-base font-semibold text-gray-900 dark:text-white">{profileDisplayName}</span>
              <span className="text-2xl" aria-label="Display flag">
                {selectedFlag}
              </span>
            </div>
          </motion.section>
        </div>
      </motion.div>

      <motion.div variants={variants.fadeInUp(12)}>
        <div className="grid gap-4 lg:grid-cols-2">
          <motion.section 
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 text-center shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
          >
            <header className="mb-3 text-center sm:mb-4">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Avatar decoration</h2>
            </header>
            <div className="mx-auto w-full max-w-sm">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
                onClick={() => setDecorationModalOpen(true)}
              >
                Change decorations
              </motion.button>
            </div>
          </motion.section>

          <motion.section 
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 text-center shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
          >
            <header className="mb-3 sm:mb-4">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Name color</h2>
            </header>
            <div className="mx-auto w-full max-w-sm">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
                onClick={() => setNameColorModalOpen(true)}
              >
                Change color
              </motion.button>
            </div>
          </motion.section>
        </div>
      </motion.div>

      {/* Preferred Platform & Region as independent blocks */}
      <motion.div variants={variants.fadeInUp(14)}>
        <div className="grid gap-4 lg:grid-cols-2">
          <motion.section 
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
          >
            <header className="mb-3 text-center sm:mb-4">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Preferred Platform</h2>
            </header>
            <div className="relative mx-auto w-full max-w-sm">
              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="relative flex w-full items-center justify-center rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
                aria-label="Select preferred platform"
                aria-expanded={platformMenuOpen}
                onClick={() => setPlatformMenuOpen((open) => !open)}
              >
                <span>{preferredPlatform}</span>
                <ChevronDown className="absolute right-4 h-4 w-4 text-gray-500 dark:text-white/60" aria-hidden />
              </motion.button>
              {platformMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#0c1022]"
                >
                  <div className="max-h-60 overflow-auto p-1">
                    {PLATFORM_OPTIONS.map((platform) => (
                      <button
                        key={platform}
                        type="button"
                        onClick={() => {
                          setPreferredPlatform(platform);
                          setPlatformMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-gray-100 dark:hover:bg-white/5 ${
                          preferredPlatform === platform ? 'bg-gray-200 text-gray-900 dark:bg-white/10 dark:text-white' : 'text-gray-700 dark:text-white/80'
                        }`}
                      >
                        <span>{platform}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.section>

          <motion.section 
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
          >
            <header className="mb-3 text-center sm:mb-4">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Preferred Region</h2>
            </header>
            <div className="relative mx-auto w-full max-w-sm">
              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="relative flex w-full items-center justify-center rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
                aria-label="Select preferred region"
                aria-expanded={regionMenuOpen}
                onClick={() => setRegionMenuOpen((open) => !open)}
              >
                <span>{preferredRegion}</span>
                <ChevronDown className="absolute right-4 h-4 w-4 text-gray-500 dark:text-white/60" aria-hidden />
              </motion.button>
              {regionMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#0c1022]"
                >
                  <div className="max-h-60 overflow-auto p-1">
                    {REGION_OPTIONS.map((region) => (
                      <button
                        key={region}
                        type="button"
                        onClick={() => {
                          setPreferredRegion(region);
                          setRegionMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-gray-100 dark:hover:bg-white/5 ${
                          preferredRegion === region ? 'bg-gray-200 text-gray-900 dark:bg-white/10 dark:text-white' : 'text-gray-700 dark:text-white/80'
                        }`}
                      >
                        <span>{region}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.section>
        </div>
      </motion.div>

      <motion.div variants={variants.fadeInUp(16)}>
        <motion.section 
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
        >
          <header className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Epic Games Account</h2>
            {!epicLinked && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full bg-gray-200 px-3.5 py-1.5 text-xs font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
                aria-label="Connect with Epic Games to link your account"
                onClick={() => {
                  setEpicLinkedState(true);
                  setEpicUsernameState(epicUsernameState || 'Epic Games Account');
                  setEpicAccountId((prev) => prev || generateEpicId());
                  if (typeof window !== 'undefined') {
                    window.open('https://www.epicgames.com/id/login', '_blank');
                  } else {
                    console.warn('Window not available');
                  }
                }}
              >
                Connect
              </motion.button>
            )}
          </header>

          <div className="space-y-3">
            <div className="rounded-xl bg-gray-100 px-4 py-3 dark:bg-white/5">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-600 dark:text-white/60">Username</p>
                  <p className={`mt-0.5 text-sm font-semibold ${epicLinked ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-white/60'}`}>
                    {displayEpicName}
                  </p>
                </div>
                {epicLinked && epicAccountId && (
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-600 dark:text-white/60">Account ID</p>
                    <p className="mt-0.5 text-xs font-mono text-gray-700 dark:text-white/70">{epicAccountId}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>

      <motion.div variants={variants.fadeInUp(20)}>
        <motion.section
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          className="rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5"
          aria-label="Connected social accounts"
        >
          <header className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">Connected social accounts</h2>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gray-200 px-3.5 py-1.5 text-xs font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
              onClick={() => setSocialModalOpen(true)}
            >
              Add accounts
            </motion.button>
          </header>
          <div className="divide-y divide-gray-200 dark:divide-white/10">
            {connectedSocials.map((social) => (
              (() => {
                const providerMeta = SOCIAL_PROVIDERS.find(
                  (p) => p.name === social.provider || p.label === social.provider,
                );
                return (
              <div
                key={`${social.provider}-${social.account}`}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                {providerMeta ? (
                  <img
                    src={providerMeta.iconUrl}
                    alt={`${providerMeta.label} logo`}
                    className="h-7 w-7"
                    loading="lazy"
                    aria-hidden
                  />
                ) : (
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/10 text-xs font-semibold">
                    <span aria-hidden>{social.provider.charAt(0)}</span>
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">{social.provider}</p>
                  <p className="truncate text-xs text-gray-600 dark:text-white/60">{social.account}</p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full bg-gray-200 px-3 py-1.5 text-xs font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
                  onClick={() => handleDisconnectSocial(social.provider)}
                >
                  Disconnect
                </motion.button>
              </div>
                );
              })()
            ))}
          </div>
        </motion.section>
      </motion.div>
    </motion.section>
  );
}
