'use client';

import { motion } from 'framer-motion';
import { ABOUT_VALUES } from '@/data/mocks/mainMocks';
import {
  staggerContainer,
  childVariants,
  sectionVariants,
  cardsViewport,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

export function AboutValuesSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 text-center"
    >
      <motion.div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Our commitment to accessibility, fairness, and constant support
        </h2>
        <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
          We believe every gamer should have the chance to compete, grow and be rewarded for their performance - and our values reflect that.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={cardsViewport}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {ABOUT_VALUES.map((value) => {
          const Icon = value.icon;
          return (
            <motion.div
              key={value.title}
              variants={childVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex h-full flex-col items-center gap-4 rounded-3xl border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/40 to-white p-8 text-center shadow-[0_18px_45px_-40px_rgba(116,20,255,0.35)] backdrop-blur"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-winalia-violet">
                {Icon && <Icon className="h-6 w-6" />}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">{value.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
