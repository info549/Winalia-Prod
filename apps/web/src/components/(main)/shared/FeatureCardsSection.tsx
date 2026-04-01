'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import {
  childVariants,
  cardVariants,
  sectionVariants,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

interface FeatureCard {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
  cta?: string;
  href?: string;
}

interface FeatureCardsSectionProps {
  title: string;
  subtitle?: string;
  features: FeatureCard[];
  columns?: 2 | 3 | 4;
  variant?: 'default' | 'centered' | 'minimal';
  primaryCta?: {
    text: string;
    href: string;
  };
}

export default function FeatureCardsSection({
  title,
  subtitle,
  features,
  columns = 3,
  variant = 'default',
  primaryCta,
}: FeatureCardsSectionProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  const alignment = variant === 'centered' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-12"
    >
      <motion.div variants={childVariants} className="flex flex-col items-center text-center gap-3">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h2>
        {subtitle && <p className="max-w-3xl text-base text-gray-600">{subtitle}</p>}
        {primaryCta && (
          <AnimatedGradientButton href={primaryCta.href} size="sm">
            <span className="flex items-center gap-2">
              {primaryCta.text}
              <ArrowRight className="h-4 w-4" />
            </span>
          </AnimatedGradientButton>
        )}
      </motion.div>

      <motion.div
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        className={`grid gap-6 ${gridCols[columns]}`}
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const cardPadding = variant === 'minimal' ? 'p-5' : 'p-6';

          return (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              custom={{ delay: index * 0.05 }}
              className={`flex h-full flex-col gap-4 rounded-2xl border border-purple-100/80 bg-white/95 ${cardPadding} shadow-sm shadow-purple-200/40`}
            >
              <div className={`flex flex-col gap-3 ${alignment}`}>
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient ?? 'from-purple-100 via-white to-rose-100'} text-purple-700`}>
                  <Icon className="h-6 w-6" />
                </span>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>

              {feature.cta && feature.href && (
                <div className={variant === 'centered' ? 'flex justify-center' : ''}>
                  <Link
                    href={feature.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition hover:text-purple-500"
                  >
                    {feature.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
