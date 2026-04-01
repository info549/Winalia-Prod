'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-8 w-8 sm:h-10 sm:w-10" />;

  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="relative flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-700 outline-none transition hover:bg-gray-200 focus-visible:ring-2 focus-visible:ring-winalia-violet/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-white/40 sm:h-10 sm:w-10"
      aria-label="Toggle dark mode"
    >
      {theme === 'dark' ? (
        <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      ) : (
        <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      )}
    </button>
  );
}
