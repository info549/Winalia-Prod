'use client';

import { motion } from 'framer-motion';
import { HOW_TO_PLAY_STEPS } from '@/data/mocks/mainMocks';
import {
  staggerContainer,
  childVariants,
  cardVariants,
  sectionVariants,
  sectionViewport,
  cardsViewport,
} from '@/components/shared/AnimationConfig';

export function HowToPlayStepsSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="bg-white px-4 sm:px-6"
    >
      <motion.div variants={childVariants} className="mb-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          How it works in 3 steps
        </h2>
        <p className="text-base text-gray-600 sm:text-lg">Turn your matches into real rewards in a few minutes.</p>
      </motion.div>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={cardsViewport}
        className="mx-auto grid max-w-5xl gap-6 justify-items-center md:grid-cols-3"
      >
        {HOW_TO_PLAY_STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={index}
              variants={cardVariants}
              custom={index}
              whileHover="hover"
              className="relative flex h-full w-full max-w-sm flex-col rounded-3xl border border-gray-200 bg-white p-6 text-center shadow-md transition-all hover:border-winalia-violet/40 hover:shadow-lg sm:p-8"
            >
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-winalia-violet to-winalia-rose shadow-lg">
                <Icon className="h-8 w-8 text-white" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-winalia-violet">Step {index + 1}</p>
              <h3 className="mt-3 text-xl font-bold text-gray-900">{step.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">{step.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
