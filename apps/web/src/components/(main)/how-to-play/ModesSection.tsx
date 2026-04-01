'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sword, Trophy } from 'lucide-react';
import { HOW_TO_PLAY_MODES } from '@/data/mocks/mainMocks';
import { staggerContainer, childVariants, cardVariants } from '@/components/shared/AnimationConfig';

export function HowToPlayModesSection() {
  return (
    <motion.section variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="bg-white px-4 sm:px-6">
      <motion.div variants={childVariants} className="mb-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          Choose your mode
        </h2>
      </motion.div>
      <div className="mx-auto grid max-w-5xl gap-6 sm:gap-8 md:grid-cols-2">
        {HOW_TO_PLAY_MODES.map((mode, index) => {
          const ModeIcon = mode.accent === 'violet' ? Sword : Trophy;
          const isRose = mode.accent === 'rose';
          return (
            <motion.div
              key={mode.name}
              variants={cardVariants}
              custom={index}
              whileHover="hover"
              className="group relative rounded-3xl border border-gray-200 bg-white p-6 text-center shadow-md transition-all hover:border-winalia-violet/40 hover:shadow-lg sm:p-8"
            >
              <div className="flex flex-col items-center gap-3">
                <ModeIcon className={`h-8 w-8 ${isRose ? 'text-winalia-rose' : 'text-winalia-violet'}`} />
                <h3 className="text-2xl font-bold text-gray-900">{mode.name}</h3>
                {mode.description && (
                  <p className="text-sm text-gray-600">
                    {mode.description}
                  </p>
                )}
              </div>
              <ul className="mt-6 space-y-4 text-sm text-gray-600 sm:mt-8">
                {mode.features.map((feature) => {
                  const IconComponent = feature.icon;
                  return (
                    <li key={feature.text} className="flex items-start gap-3 text-left text-gray-700">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-xl bg-${mode.accent === 'rose' ? 'rose' : 'violet'}-50`}>
                        <IconComponent className="h-4 w-4" />
                      </span>
                      <span>{feature.text}</span>
                    </li>
                  );
                })}
              </ul>
              <Link
                href={mode.href}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-6 py-3 text-sm font-semibold text-white shadow-lg transition-shadow hover:shadow-xl sm:mt-8 ${isRose ? 'from-winalia-rose to-winalia-violet hover:shadow-winalia-rose/30' : 'from-winalia-violet to-winalia-rose hover:shadow-winalia-violet/30'}`}
              >
                {mode.cta}
                <ModeIcon className="h-5 w-5" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
