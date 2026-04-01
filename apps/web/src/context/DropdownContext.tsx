"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

interface DropdownContextType {
  openDropdownId: string | null;
  openDropdown: (id: string) => void;
  closeDropdown: () => void;
  closeAllDropdowns: () => void;
  isDropdownOpen: (id: string) => boolean;
}

const DropdownContext = createContext<DropdownContextType | undefined>(undefined);

export function DropdownProvider({ children }: { children: React.ReactNode }) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const openDropdown = useCallback((id: string) => {
    setOpenDropdownId(id);
  }, []);

  const closeDropdown = useCallback(() => {
    setOpenDropdownId(null);
  }, []);

  const closeAllDropdowns = useCallback(() => {
    setOpenDropdownId(null);
  }, []);

  const isDropdownOpen = useCallback((id: string) => {
    return openDropdownId === id;
  }, [openDropdownId]);

  // Global click handler to close dropdowns when clicking outside
  useEffect(() => {
    if (!openDropdownId) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      // Check if click is on a dropdown toggle button
      if (target.closest('.dropdown-toggle') || target.closest('[data-dropdown-toggle]')) {
        return;
      }

      // Check if click is inside any dropdown content
      if (target.closest('[data-dropdown-content]')) {
        return;
      }

      // Close the dropdown if clicked outside
      closeDropdown();
    };

    // Add listener after a small delay to avoid immediate closure
    const timeoutId = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 0);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdownId, closeDropdown]);

  return (
    <DropdownContext.Provider
      value={{
        openDropdownId,
        openDropdown,
        closeDropdown,
        closeAllDropdowns,
        isDropdownOpen,
      }}
    >
      {children}
    </DropdownContext.Provider>
  );
}

export function useDropdown() {
  const context = useContext(DropdownContext);
  if (context === undefined) {
    throw new Error('useDropdown must be used within a DropdownProvider');
  }
  return context;
}