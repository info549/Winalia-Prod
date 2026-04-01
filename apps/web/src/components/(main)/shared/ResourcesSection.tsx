'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  childVariants,
  columnVariants,
  staggerContainer,
  sectionVariants,
  sectionViewport,
  cardsViewport,
} from '@/components/shared/AnimationConfig';

interface Resource {
  icon: LucideIcon;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
}

interface ResourcesSectionProps {
  title: string;
  subtitle?: string;
  resources: Resource[];
}

export default function ResourcesSection({
  title,
  subtitle,
  resources,
}: ResourcesSectionProps) {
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
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={cardsViewport}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {resources.map((resource, index) => {
          const Icon = resource.icon;

          return (
            <motion.div
              key={resource.title}
              variants={columnVariants}
              custom={{ delay: index * 0.05 }}
              className="flex flex-col gap-4 rounded-2xl border border-purple-100/70 bg-white/95 p-6 text-left shadow-sm shadow-purple-200/40"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 via-white to-rose-100 text-purple-700">
                <Icon className="h-5 w-5" />
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{resource.title}</h3>
                <p className="text-sm text-gray-600">{resource.description}</p>
              </div>

              <Link
                href={resource.linkHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition hover:text-purple-500"
              >
                {resource.linkText}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
