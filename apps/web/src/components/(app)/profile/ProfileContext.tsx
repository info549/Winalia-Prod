'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type ProfileContextValue = {
  avatar?: string;
  setAvatar: (avatar?: string) => void;
  countryFlag?: string;
  setCountryFlag: (flag?: string) => void;
  displayName?: string;
  setDisplayName: (name?: string) => void;
};

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  avatar: 'profile-avatar',
  flag: 'profile-flag',
  displayName: 'profile-display-name',
};

export function ProfileProvider({
  children,
  initialAvatar,
  initialFlag,
  initialDisplayName,
}: {
  children: ReactNode;
  initialAvatar?: string | null;
  initialFlag?: string | null;
  initialDisplayName?: string;
}) {
  const [avatar, setAvatarState] = useState<string | undefined>(initialAvatar || undefined);
  const [countryFlag, setCountryFlagState] = useState<string | undefined>(initialFlag || undefined);
  const [displayName, setDisplayNameState] = useState<string | undefined>(initialDisplayName);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!initialAvatar) {
      const storedAvatar = localStorage.getItem(STORAGE_KEYS.avatar);
      if (storedAvatar) {
        setAvatarState(storedAvatar);
      }
    }
    if (!initialFlag) {
      const storedFlag = localStorage.getItem(STORAGE_KEYS.flag);
      if (storedFlag) {
        setCountryFlagState(storedFlag);
      }
    }
    if (!initialDisplayName) {
      const storedName = localStorage.getItem(STORAGE_KEYS.displayName);
      if (storedName) {
        setDisplayNameState(storedName);
      }
    }
  }, [initialAvatar, initialFlag, initialDisplayName]);

  const setAvatar = (value?: string) => {
    setAvatarState(value);
    if (typeof window === 'undefined') return;
    if (value) {
      localStorage.setItem(STORAGE_KEYS.avatar, value);
    } else {
      localStorage.removeItem(STORAGE_KEYS.avatar);
    }
  };

  const setCountryFlag = (value?: string) => {
    setCountryFlagState(value);
    if (typeof window === 'undefined') return;
    if (value) {
      localStorage.setItem(STORAGE_KEYS.flag, value);
    } else {
      localStorage.removeItem(STORAGE_KEYS.flag);
    }
  };

  const setDisplayName = (value?: string) => {
    setDisplayNameState(value);
    if (typeof window === 'undefined') return;
    if (value) {
      localStorage.setItem(STORAGE_KEYS.displayName, value);
    } else {
      localStorage.removeItem(STORAGE_KEYS.displayName);
    }
  };

  return (
    <ProfileContext.Provider value={{ avatar, setAvatar, countryFlag, setCountryFlag, displayName, setDisplayName }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfileContext() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfileContext must be used within a ProfileProvider');
  }
  return context;
}
