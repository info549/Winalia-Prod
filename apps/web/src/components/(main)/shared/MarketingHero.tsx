'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { heroVariants, heroViewport } from '@/components/shared/AnimationConfig';

interface MarketingHeroProps {
  title: string;
  subtitle?: string;
  primaryCta?: {
    text: string;
    href?: string;
    onClick?: () => void;
    icon?: React.ReactNode;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
  children?: React.ReactNode;
}

export default function MarketingHero({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  children,
}: MarketingHeroProps) {
  return (
    <motion.section
      variants={heroVariants}
      initial="hidden"
      whileInView="visible"
      viewport={heroViewport}
      className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-8 sm:p-12 shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)]"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/10 via-transparent to-winalia-rose/10"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundSize: '200% 200%' }}
      />
      
      <div className="flex flex-col items-center text-center gap-6">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
            {subtitle}
          </p>
        )}
        
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {primaryCta && (
              <AnimatedGradientButton
                href={primaryCta.href}
                onClick={primaryCta.onClick}
              >
                <span className="flex items-center gap-2">
                  {primaryCta.text}
                  {primaryCta.icon || <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />}
                </span>
              </AnimatedGradientButton>
            )}
            {secondaryCta && (
              <a
                href={secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-purple-100 px-8 py-4 text-sm font-semibold text-purple-700 transition-colors hover:border-purple-200 hover:text-purple-900"
              >
                {secondaryCta.text}
              </a>
            )}
          </div>
        )}
        
        {children}
      </div>
    </motion.section>
  );
}
