'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { 
  childVariants,
  columnVariants,
  staggerContainer,
  sectionVariants,
  sectionViewport,
  cardsViewport
} from '@/components/shared/AnimationConfig';

interface ContactOption {
  icon: LucideIcon;
  title: string;
  description: string;
  buttonText?: string;
  buttonHref?: string;
  onClick?: () => void;
  arrow?: boolean;
}

interface ContactOptionsSectionProps {
  title: string;
  subtitle?: string;
  options: ContactOption[];
}

export default function ContactOptionsSection({
  title,
  subtitle,
  options,
}: ContactOptionsSectionProps) {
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
        {subtitle && <p className="max-w-2xl text-sm text-gray-600 sm:text-base">{subtitle}</p>}
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={cardsViewport}
        className="grid gap-6 md:grid-cols-3"
      >
        {options.map((option, index) => {
          const Icon = option.icon;

          return (
            <motion.div
              key={option.title}
              variants={columnVariants}
              custom={{ delay: index * 0.05 }}
              className="flex flex-col gap-4 rounded-2xl border border-purple-100/70 bg-white/95 p-6 text-left shadow-sm shadow-purple-200/40"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-purple-50 p-3 text-purple-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-gray-900">{option.title}</h3>
              </div>
              <p className="text-sm text-gray-600">{option.description}</p>

              {option.buttonText && option.buttonHref && (
                <AnimatedGradientButton href={option.buttonHref} size="sm" className="self-start">
                  <span className="flex items-center gap-2">
                    {option.buttonText}
                    {option.arrow !== false && <ArrowRight className="h-4 w-4" />}
                  </span>
                </AnimatedGradientButton>
              )}

              {option.buttonText && !option.buttonHref && option.onClick && (
                <button
                  type="button"
                  onClick={option.onClick}
                  className="inline-flex items-center gap-2 self-start rounded-full border border-purple-200 px-4 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
                >
                  {option.buttonText}
                  {option.arrow !== false && <ArrowRight className="h-4 w-4" />}
                </button>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
