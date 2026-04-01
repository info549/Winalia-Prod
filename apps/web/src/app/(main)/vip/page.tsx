'use client';

import { motion } from 'framer-motion';
import CTABanner from '@/components/shared/CTABanner';
import { FAQSection } from '@/components/shared/FAQSection';
import { VIP_FAQS } from '@/data/mocks/mainMocks';
import { sectionVariants, sectionViewport, staggerContainer } from '@/components/shared/AnimationConfig';
import {
  VIPHeroSection,
  VIPPricingSection,
  VIPComparisonSection,
  VIPStatsSection,
} from '@/components/(main)/vip';

export default function VIPPage() {
  return (
    <main className="bg-white">
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
            <VIPHeroSection />
            <VIPPricingSection />
            <VIPComparisonSection />
            <VIPStatsSection />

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
                subtitle="Everything you need to know about Winalia Premium."
                faqs={VIP_FAQS}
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
    </main>
  );
}