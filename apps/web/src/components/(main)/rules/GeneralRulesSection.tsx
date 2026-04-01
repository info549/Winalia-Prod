'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { GENERAL_RULES } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function GeneralRulesSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="bg-white"
    >
      <motion.div variants={childVariants} className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">General Rules</h2>
        <p className="mt-4 text-base text-gray-600 sm:text-lg">These rules apply to all players and game modes on Winalia.</p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2">
        {GENERAL_RULES.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="flex flex-col gap-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-md sm:p-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-winalia-violet/10 via-winalia-rose/10 to-winalia-violet/10 text-winalia-violet">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>
              {category.description && <p className="text-sm text-gray-600">{category.description}</p>}
              <ul className="space-y-3">
                {category.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-winalia-violet mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              {category.footer && <p className="text-sm font-medium text-gray-700 border-t border-gray-100 pt-4">{category.footer}</p>}
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
