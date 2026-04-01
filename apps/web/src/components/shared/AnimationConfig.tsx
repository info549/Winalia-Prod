import { Variants } from 'framer-motion';
import { useState, useEffect } from 'react';

// Exact animation variants from homepage
export const heroVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export type ColumnCustom = {
  delay: number;
  offset?: number;
};

export const columnVariants = {
  hidden: ({ offset = 0 }: ColumnCustom) => ({
    opacity: 0,
    y: offset + 24,
  }),
  visible: ({ delay, offset = 0 }: ColumnCustom) => ({
    opacity: 1,
    y: offset,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const childVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
};

export const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: index * 0.08, ease: 'easeOut' },
  }),
  hover: {
    y: -4,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
};

export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const statsVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

// Hook for preloaded animations
export const usePageLoaded = (delay = 300) => {
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoaded(true);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [delay]);

  return isPageLoaded;
};

// Viewport settings for consistent animations - exact match from homepage
export const standardViewport = { once: true, amount: 0.3 };

// Additional viewport settings for different sections
export const heroViewport = { once: true, amount: 0.3 };
export const cardsViewport = { once: true, amount: 0.2 };
export const sectionViewport = { once: true, amount: 0.4 };

// Animation helpers for floating elements
export const floatingAnimation = {
  y: (range = 16) => ({
    y: [0, range, 0],
    transition: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
  }),
  opacity: {
    opacity: [0.85, 1, 0.85],
    transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
  },
  scale: {
    scale: [1, 1.05, 1],
    transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
  },
};
