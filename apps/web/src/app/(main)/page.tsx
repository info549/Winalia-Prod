'use client';

import { FAQSection } from '@/components/shared/FAQSection';
import CTABanner from '@/components/shared/CTABanner';
import { WinaMatchSection } from '@/components/(main)/home/WinaMatchSection';
import { ComparisonSection } from '@/components/(main)/home/ComparisonSection';
import { EarningsTicker } from '@/components/(main)/home/EarningsTicker';
import { HeroSection } from '@/components/(main)/home/HeroSection';
import { RankedSection } from '@/components/(main)/home/RankedSection';
import { StatsSection } from '@/components/(main)/home/StatsSection';
import { TestimonialsSection } from '@/components/(main)/home/TestimonialsSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          <HeroSection />
          <WinaMatchSection />
          <ComparisonSection />
          <EarningsTicker />
          <TestimonialsSection />
          <RankedSection />
          <FAQSection />
          <CTABanner />
        </div>
      </div>
    </div>
  );
}
