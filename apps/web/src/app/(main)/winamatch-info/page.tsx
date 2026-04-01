'use client';

import { motion } from 'framer-motion';
import CTABanner from '@/components/shared/CTABanner';
import { FAQSection } from '@/components/shared/FAQSection';
import { CASH_MATCHES_STATS, CASH_MATCHES_FEATURES, WINA_MATCHES_FAQS } from '@/data/mocks/mainMocks';
import { sectionVariants, sectionViewport, staggerContainer } from '@/components/shared/AnimationConfig';
import {
  WinaMatchHeroSection,
  WinaMatchLiveSection,
  WinaMatchFeaturesSection,
} from '@/components/(main)/winamatch-info';

export default function WinaMatchInfoPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          <WinaMatchHeroSection />
          <WinaMatchLiveSection />
          <WinaMatchFeaturesSection />

          <motion.section
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-10"
          >
            <FAQSection
              badgeLabel="FAQ"
              title="Frequently asked questions"
              subtitle="Everything you need to know about WinaMatch."
              faqs={WINA_MATCHES_FAQS}
            />
          </motion.section>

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
