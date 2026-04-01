'use client';

import { motion } from 'framer-motion';
import CTABanner from '@/components/shared/CTABanner';
import { sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';
import {
  AboutHeroSection,
  AboutQuoteSection,
  AboutStatsSection,
  AboutValuesSection,
} from '@/components/(main)/about';

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="fixed inset-0 -z-30 bg-white" />
      <div className="relative overflow-hidden">
        <AboutHeroSection />
        <AboutQuoteSection />
        <AboutStatsSection />
        <AboutValuesSection />

        {/* CTA Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          className="bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 pb-24">
            <CTABanner />
          </div>
        </motion.section>
      </div>
    </div>
  );
}
