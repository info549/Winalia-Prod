import { useState, useCallback } from 'react';

/**
 * Custom hook for managing modal state
 */
export const useModal = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);
  
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);
  
  return { isOpen, open, close, toggle };
};

/**
 * Custom hook for managing multiple modals
 */
export const useModals = () => {
  const victoryModal = useModal();
  const defeatModal = useModal();
  const evidenceModal = useModal();
  const rulesModal = useModal();
  const revealOpponentModal = useModal();
  
  return {
    victory: victoryModal,
    defeat: defeatModal,
    evidence: evidenceModal,
    rules: rulesModal,
    revealOpponent: revealOpponentModal,
  };
};

/**
 * Custom hook for managing copy state with timeout
 */
export const useCopyState = (timeoutMs = 2000) => {
  const [copied, setCopied] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const setCopiedWithTimeout = useCallback((id: string | null = null) => {
    setCopied(true);
    setCopiedId(id);
    setTimeout(() => {
      setCopied(false);
      setCopiedId(null);
    }, timeoutMs);
  }, [timeoutMs]);
  
  return { copied, copiedId, setCopied: setCopiedWithTimeout };
};

// Re-export hooks from subdirectories
export { useKeyboardShortcuts } from './useKeyboardShortcuts';
export { useMatchActions } from './useMatchActions';
export type { KeyboardShortcutsConfig } from './useKeyboardShortcuts';
export type { UseMatchActionsConfig } from './useMatchActions';
