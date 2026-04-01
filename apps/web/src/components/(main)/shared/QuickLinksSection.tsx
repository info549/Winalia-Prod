'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  childVariants,
  cardVariants,
  sectionVariants,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

interface QuickLink {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  cta: string;
}

interface QuickLinksSectionProps {
  title: string;
  subtitle?: string;
  links: QuickLink[];
  columns?: 2 | 3;
}

export default function QuickLinksSection({
  title,
  subtitle,
  links,
  columns = 2,
}: QuickLinksSectionProps) {
  const gridCols = columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3';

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
        {subtitle && <p className="max-w-2xl text-base text-gray-600">{subtitle}</p>}
      </motion.div>

      <motion.div
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        className={`grid gap-6 ${gridCols}`}
      >
        {links.map((link, index) => {
          const Icon = link.icon;

          return (
            <motion.div
              key={link.title}
              variants={cardVariants}
              custom={{ delay: index * 0.05 }}
              className="group flex flex-col gap-4 rounded-2xl border border-purple-100/70 bg-white/95 p-6 text-left shadow-sm shadow-purple-200/40 transition hover:shadow-md hover:shadow-purple-200/60"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 via-white to-rose-100 text-purple-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-gray-900">{link.title}</h3>
              </div>
              <p className="text-sm text-gray-600">{link.description}</p>

              <Link
                href={link.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition group-hover:text-purple-500"
              >
                {link.cta}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
