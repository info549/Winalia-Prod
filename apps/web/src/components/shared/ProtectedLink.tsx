'use client';

import { ReactNode } from 'react';
import AnimatedGradientButton from './AnimatedGradientButton';

interface ProtectedLinkProps {
  href: string;
  requireAuth?: boolean;
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'gradient' | 'white';
  onClick?: () => void;
}

// Web app routes that require authentication
const PROTECTED_ROUTES = [
  '/ranked',
  '/winamatch',
  '/dashboard',
  '/profile',
  '/wallet',
  '/shop',
  '/settings',
  '/teams',
  '/watch',
  '/premium',
];

export default function ProtectedLink({
  href,
  children,
  ...props
}: ProtectedLinkProps) {
  // Backend removed - simplified version without auth check
  // For now, just pass through to the href without auth protection
  // This will be re-implemented when the new backend is ready
  
  return (
    <AnimatedGradientButton href={href} {...props}>
      {children}
    </AnimatedGradientButton>
  );
}