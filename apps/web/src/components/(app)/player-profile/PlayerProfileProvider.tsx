'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import PlayerProfileModal, {
  type PlayerProfileData,
  type PlayerProfileMode,
} from './PlayerProfileModal';

interface PlayerProfileContextValue {
  openProfile: (player: PlayerProfileData, mode?: PlayerProfileMode) => void;
  closeProfile: () => void;
}

const PlayerProfileContext = createContext<PlayerProfileContextValue | null>(null);

interface PlayerProfileState {
  player: PlayerProfileData | null;
  mode: PlayerProfileMode;
  isOpen: boolean;
}

export function PlayerProfileProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlayerProfileState>({
    player: null,
    mode: 'ranked',
    isOpen: false,
  });

  const openProfile = useCallback((player: PlayerProfileData, mode: PlayerProfileMode = 'ranked') => {
    setState({ player, mode, isOpen: true });
  }, []);

  const closeProfile = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleModeChange = useCallback((mode: PlayerProfileMode) => {
    setState((prev) => ({ ...prev, mode }));
  }, []);

  const value = useMemo(() => ({ openProfile, closeProfile }), [openProfile, closeProfile]);

  return (
    <PlayerProfileContext.Provider value={value}>
      {children}
      <PlayerProfileModal
        isOpen={state.isOpen}
        onClose={closeProfile}
        player={state.player}
        activeMode={state.mode}
        onModeChange={handleModeChange}
      />
    </PlayerProfileContext.Provider>
  );
}

export const usePlayerProfile = () => {
  const context = useContext(PlayerProfileContext);
  if (!context) {
    throw new Error('usePlayerProfile must be used within a PlayerProfileProvider');
  }
  return context;
};
