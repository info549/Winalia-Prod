import { useEffect } from 'react';

export interface KeyboardShortcutsConfig {
  onEscape?: () => void;
  onCopyMatchId?: () => void;
  isModalOpen?: boolean;
}

/**
 * Custom hook for keyboard shortcuts
 */
export const useKeyboardShortcuts = ({
  onEscape,
  onCopyMatchId,
  isModalOpen = false,
}: KeyboardShortcutsConfig) => {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // ESC to close modals
      if (e.key === 'Escape' && onEscape) {
        onEscape();
      }
      
      // Ctrl/Cmd + C to copy match ID (only when no modal is open)
      if ((e.ctrlKey || e.metaKey) && e.key === 'c' && !e.shiftKey && onCopyMatchId) {
        if (!isModalOpen) {
          e.preventDefault();
          onCopyMatchId();
        }
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onEscape, onCopyMatchId, isModalOpen]);
};
