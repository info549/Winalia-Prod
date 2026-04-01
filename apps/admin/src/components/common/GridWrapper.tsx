import React from 'react';

/**
 * Standard grid column presets.
 *
 * Each preset defines responsive column counts at base / sm / md / lg breakpoints.
 * The naming convention is `cols-{base}-{sm}-{lg}` for the most common patterns,
 * plus a few special-purpose presets.
 */
const presets = {
  /** 1 → 2 → 4  — stat cards, KPI grids */
  'stats': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',

  /** 1 → 2  — side-by-side panels, activity feeds */
  'halves': 'grid-cols-1 lg:grid-cols-2',

  /** 1 → 2 → 3  — info grids, fee structures */
  'thirds': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',

  /** 1 → 3  — role permissions, compact grids */
  'trio': 'grid-cols-1 md:grid-cols-3',

  /** 2 → 4  — compact info grids (never single-col) */
  'compact': 'grid-cols-2 sm:grid-cols-4',

  /** 1 → 2 → 2  — form layouts, detail grids */
  'form': 'grid-cols-1 sm:grid-cols-2',

  /** 1 → 3 → 6  — wide summary rows */
  'wide': 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-6',

  /** 1 → 4  — single-row stat bars (skips 2-col) */
  'bar': 'grid-cols-1 sm:grid-cols-4',

  /** 1 → 5  — match stats, 5-metric rows */
  'quint': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
} as const;

export type GridPreset = keyof typeof presets;

interface GridWrapperProps {
  /** Predefined responsive column layout */
  preset?: GridPreset;
  /** Custom grid-cols classes (overrides preset) */
  cols?: string;
  /** Gap size — responsive by default */
  gap?: 'sm' | 'md' | 'lg' | 'none';
  /** Additional class names */
  className?: string;
  children: React.ReactNode;
}

const gapStyles = {
  none: '',
  sm: 'gap-3 sm:gap-4',
  md: 'gap-4 sm:gap-5',
  lg: 'gap-5 sm:gap-6',
};

export function GridWrapper({
  preset = 'stats',
  cols,
  gap = 'md',
  className = '',
  children,
}: GridWrapperProps) {
  const colClasses = cols ?? presets[preset];
  const gapClasses = gapStyles[gap];

  return (
    <div className={`grid ${colClasses} ${gapClasses} ${className}`}>
      {children}
    </div>
  );
}
