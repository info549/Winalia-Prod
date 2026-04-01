'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

type AnimatedGradientButtonProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'gradient' | 'white';
};

export default function AnimatedGradientButton({
  href,
  onClick,
  children,
  className = '',
  type = 'button',
  disabled = false,
  fullWidth = false,
  size = 'md',
  variant = 'gradient',
}: AnimatedGradientButtonProps) {
  const MotionLink = motion(Link);
  const isWhiteVariant = variant === 'white';
  // Size variants
  const sizeClasses = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-8 py-4 text-sm',
    lg: 'px-10 py-5 text-base',
  };

  // Base classes for all buttons
  const baseClasses = `
    relative overflow-hidden rounded-full font-semibold
    inline-flex items-center justify-center gap-2 transition-all
    ${fullWidth ? 'w-full' : ''}
    ${sizeClasses[size]}
    ${disabled ? 'opacity-60 cursor-not-allowed' : ''}
    ${isWhiteVariant ? 'bg-white text-purple-700 border border-purple-100/60' : 'text-white'}
    ${className}
  `;

  const hoverLift = disabled ? undefined : { y: -2 };
  const tapPress = disabled ? undefined : { scale: 0.97 };

  // The animated button content
  const ButtonContent = () => (
    <>
      {/* Gradient background */}
      {isWhiteVariant ? (
        <span className="absolute inset-0 bg-white" />
      ) : (
        <span className="absolute inset-0 bg-gradient-to-r from-winalia-violet to-winalia-rose" />
      )}

      {/* Hover overlay */}
      {!isWhiteVariant && (
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      )}
      
      {/* Button content */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </>
  );

  // If href is provided, render as Link
  if (href) {
    return (
      <MotionLink
        href={href}
        className={`group ${baseClasses}`}
        onClick={onClick}
        whileHover={hoverLift}
        whileTap={tapPress}
      >
        <ButtonContent />
      </MotionLink>
    );
  }

  // Otherwise render as button
  return (
    <motion.button
      type={type}
      className={`group ${baseClasses}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={hoverLift}
      whileTap={tapPress ?? {}}
    >
      <ButtonContent />
    </motion.button>
  );
}
