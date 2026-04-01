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

interface InfoCard {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  cta: string;
  color?: string;
}

interface InfoCardsSectionProps {
  title: string;
  subtitle?: string;
  cards: InfoCard[];
  columns?: 2 | 3 | 4;
  cta?: {
    text: string;
    href: string;
  };
}

export default function InfoCardsSection({
  title,
  subtitle,
  cards,
  columns = 3,
  cta,
}: InfoCardsSectionProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-8"
    >
      <motion.div variants={childVariants} className="flex flex-col items-center text-center gap-3">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
        {subtitle && <p className="max-w-3xl text-base text-gray-600">{subtitle}</p>}
        {cta && (
          <AnimatedGradientButton href={cta.href} size="sm">
            <span className="flex items-center gap-2">
              {cta.text}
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
        {cards.map((card, index) => {
          const Icon = card.icon;
          const colorClasses = card.color ?? 'from-purple-100 via-white to-rose-100 text-purple-700';

          return (
            <motion.div
              key={card.title}
              variants={cardVariants}
              custom={{ delay: index * 0.05 }}
              className="flex h-full flex-col gap-4 rounded-2xl border border-purple-100/70 bg-white/95 p-6 text-left shadow-sm shadow-purple-200/40"
            >
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${colorClasses}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                <p className="text-sm text-gray-600">{card.description}</p>
              </div>

              <Link
                href={card.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition hover:text-purple-500"
              >
                {card.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
