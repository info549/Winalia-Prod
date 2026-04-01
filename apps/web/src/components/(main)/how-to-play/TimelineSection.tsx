'use client';

import { motion } from 'framer-motion';
import { HOW_TO_PLAY_TIMELINE } from '@/data/mocks/mainMocks';
import { fadeUp, staggerContainer, childVariants } from '@/components/shared/AnimationConfig';

const TIMELINE_DURATION = 5.5;
const ICON_HIGHLIGHT_DURATION = 0.7;

const getIconDelay = (index: number, totalIcons: number) => {
  if (totalIcons <= 1) return 0;
  const position = index / (totalIcons - 1);
  return position * TIMELINE_DURATION;
};

export function HowToPlayTimelineSection() {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="bg-white px-4 sm:px-6"
    >
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          Your path from signup to earn rewards
        </h2>
        <p className="text-base text-gray-600 sm:text-lg">Follow each step and see how every match brings you closer to your next reward.</p>
      </div>

      <div className="relative mx-auto max-w-5xl px-2 sm:px-6">
        {/* Static base line */}
        <div className="pointer-events-none absolute left-[10%] right-[10%] top-12 hidden md:block">
          <div className="h-0.5 w-full rounded-full bg-gray-200" />
        </div>

        {/* Animated gradient line - single pass */}
        <motion.div
          className="pointer-events-none absolute left-[10%] right-[10%] top-12 hidden md:block"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: TIMELINE_DURATION, ease: 'linear' }}
          style={{ transformOrigin: 'left center' }}
        >
          <div className="h-0.5 w-full rounded-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-winalia-violet shadow-[0_0_16px_rgba(116,20,255,0.55)]" />
        </motion.div>

        {/* Icons synchronized with line front */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-8 md:grid-cols-5"
        >
          {HOW_TO_PLAY_TIMELINE.map((step, index) => {
            const Icon = step.icon;
            const delay = getIconDelay(index, HOW_TO_PLAY_TIMELINE.length);

            return (
              <motion.div
                key={step.title}
                variants={childVariants}
                className="flex flex-col items-center space-y-4 text-center"
              >
                <motion.div
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose sm:h-24 sm:w-24"
                  initial={{
                    scale: 1,
                    boxShadow: '0 10px 30px rgba(116, 20, 255, 0.3)',
                  }}
                  whileInView={{
                    scale: [1, 1.08, 1.02, 1],
                    boxShadow: [
                      '0 10px 30px rgba(116, 20, 255, 0.3)',
                      '0 14px 45px rgba(201, 31, 181, 0.55)',
                      '0 11px 35px rgba(116, 20, 255, 0.4)',
                      '0 10px 30px rgba(116, 20, 255, 0.3)',
                    ],
                  }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: ICON_HIGHLIGHT_DURATION,
                    ease: 'easeOut',
                    delay,
                  }}
                >
                  <motion.div
                    initial={{ scale: 1, rotate: 0 }}
                    whileInView={{
                      scale: [1, 1.12, 1.04, 1],
                      rotate: [0, 0, 2, -1, 0],
                    }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: ICON_HIGHLIGHT_DURATION,
                      ease: 'easeOut',
                      delay,
                    }}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </motion.div>
                </motion.div>

                <motion.div
                  className="space-y-1"
                  initial={{ opacity: 0.6, y: 3 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeOut',
                    delay: delay + ICON_HIGHLIGHT_DURATION * 0.3,
                  }}
                >
                  <p className="text-sm font-semibold text-gray-900">{step.title}</p>
                  <p className="text-xs text-gray-600 sm:max-w-[180px] sm:text-sm">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}
