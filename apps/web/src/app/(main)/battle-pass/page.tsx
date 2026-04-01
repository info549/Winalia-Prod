'use client';

import { motion } from 'framer-motion';
import CTABanner from '@/components/shared/CTABanner';
import { sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';
import {
  BattlePassHeroSection,
  BattlePassHowItWorksSection,
  BattlePassRewardsSection,
} from '@/components/(main)/battle-pass';

export default function BattlePassPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          <BattlePassHeroSection />
          <BattlePassHowItWorksSection />
          <BattlePassRewardsSection />

          <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            className="bg-white"
          >
            <CTABanner />
          </motion.section>
        </div>
      </div>
    </div>
  );
}
