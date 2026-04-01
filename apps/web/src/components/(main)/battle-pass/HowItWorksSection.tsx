'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Zap, Gift } from 'lucide-react';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

const howItWorksSteps = [
  {
    icon: Gamepad2,
    title: 'Play WinaMatch',
    description: 'Win or lose, every match gives you XP.',
    buttonText: 'View top matches',
    gradient: 'from-winalia-violet to-winalia-rose',
  },
  {
    icon: Zap,
    title: 'Earn XP instantly',
    description: 'Winners earn 100% XP, runners-up 50%. Every match moves you forward.',
    buttonText: 'See XP table',
    gradient: 'from-winalia-rose to-winalia-violet',
  },
  {
    icon: Gift,
    title: 'Unlock  rewards',
    description: 'Level up to claim avatars, stickers, and real money rewards.',
    buttonText: 'View all rewards',
    gradient: 'from-winalia-violet to-winalia-rose',
  },
];

export function BattlePassHowItWorksSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
          From first match to first reward
        </h2>
        <p className="mt-3 text-base text-gray-600">
          Every match counts. Every level pays.
        </p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-3">
        {howItWorksSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="rounded-3xl border border-gray-100 bg-white p-6 text-center shadow-sm"
            >
              <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${step.gradient} text-white shadow-lg`}>
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{step.description}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
