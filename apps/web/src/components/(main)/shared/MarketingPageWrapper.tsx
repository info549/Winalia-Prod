'use client';

import { motion } from 'framer-motion';
import CTABanner from '@/components/shared/CTABanner';
import { sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

interface MarketingPageWrapperProps {
  children: React.ReactNode;
  showCTA?: boolean;
}

export default function MarketingPageWrapper({
  children,
  showCTA = true,
}: MarketingPageWrapperProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          {children}
          
          {showCTA && (
            <motion.section
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={sectionViewport}
              className="bg-white"
            >
              <CTABanner />
            </motion.section>
          )}
        </div>
      </div>
    </div>
  );
}
