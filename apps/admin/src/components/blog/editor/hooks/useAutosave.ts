import { useEffect, useRef, useCallback, useState } from 'react';

interface UseAutosaveOptions {
  /** Content to watch for changes */
  content: string;
  /** Callback fired when autosave triggers */
  onSave: (content: string) => void;
  /** Debounce delay in ms (default: 2000) */
  delay?: number;
  /** Whether autosave is enabled (default: true) */
  enabled?: boolean;
}

/**
 * Debounced autosave hook. Fires `onSave` after `delay` ms of inactivity.
 * Returns `{ lastSavedAt, isDirty, saveNow }`.
 */
export function useAutosave({
  content,
  onSave,
  delay = 2000,
  enabled = true,
}: UseAutosaveOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSavedContentRef = useRef(content);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  const saveNow = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (lastSavedContentRef.current !== content) {
      onSave(content);
      lastSavedContentRef.current = content;
      setLastSavedAt(new Date());
      setIsDirty(false);
    }
  }, [content, onSave]);

  useEffect(() => {
    if (!enabled) return;
    if (content === lastSavedContentRef.current) {
      setIsDirty(false);
      return;
    }

    setIsDirty(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onSave(content);
      lastSavedContentRef.current = content;
      setLastSavedAt(new Date());
      setIsDirty(false);
    }, delay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [content, delay, enabled, onSave]);

  return { lastSavedAt, isDirty, saveNow };
}
