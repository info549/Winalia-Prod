'use client';

import { motion } from 'framer-motion';
import CTABanner from '@/components/shared/CTABanner';
import { sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';
import {
  HowToPlayHeroSection,
  HowToPlayStepsSection,
  HowToPlayTimelineSection,
  HowToPlayModesSection,
  HowToPlayResourcesSection,
} from '@/components/(main)/how-to-play';

export default function HowToPlayPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          <HowToPlayHeroSection />
          <HowToPlayStepsSection />
          <HowToPlayTimelineSection />
          <HowToPlayModesSection />
          <HowToPlayResourcesSection />

          {/* CTA */}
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
