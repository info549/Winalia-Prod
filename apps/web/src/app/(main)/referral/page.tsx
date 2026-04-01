'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { SectionBadge } from '@/components/shared/SectionBadge';
import CTABanner from '@/components/shared/CTABanner';
import { FAQSection } from '@/components/shared/FAQSection';
import {
  StepsSection,
  TestimonialsSection,
  RevenueCalculator,
} from '@/components/(main)';
import {
  REFERRAL_STEPS,
  REFERRAL_TESTIMONIALS,
  REFERRAL_FAQS,
} from '@/data/mocks/mainMocks';
import { REFERRAL_REWARD } from '@/lib/(main)/constants';
import { 
  heroVariants,
  sectionVariants,
  heroViewport,
  sectionViewport
} from '@/components/shared/AnimationConfig';

export default function ReferralPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          {/* Hero Section */}
          <motion.section
            variants={heroVariants}
            initial="hidden"
            whileInView="visible"
            viewport={heroViewport}
            className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-8 sm:p-12 shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)]"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/10 via-transparent to-winalia-rose/10"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.45, 0.65, 0.45] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
              style={{ backgroundSize: '200% 200%', willChange: 'background-position, opacity' }}
            />
            <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
              <div className="flex-1 space-y-6 text-center lg:text-left">
                <SectionBadge label="Referral Program" className="w-fit" />
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
                  Turn every invite into real rewards
                </h1>
                <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
                  Get rewarded for every player who joins Winalia through your referral link.
                </p>
                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-start">
                  <AnimatedGradientButton href="/signup" className="group w-full sm:w-auto">
                    <span className="flex items-center gap-2">
                      Start referring
                      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                    </span>
                  </AnimatedGradientButton>
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-purple-100 px-6 py-3 text-sm font-semibold text-purple-700 sm:w-auto"
                  >
                    Talk to our team
                  </Link>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative mx-auto w-full max-w-sm rounded-3xl border border-white/40 bg-white p-6 shadow-2xl">
                  <div className="space-y-3">
                    {[24, 52, 87].map((value, index) => (
                      <motion.div
                        key={value}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ delay: 0.1 * index, duration: 0.5, ease: 'easeOut' }}
                        className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-sm"
                      >
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Referrals {index + 1}</p>
                          <p className="text-base font-bold text-gray-900">{value} invites</p>
                        </div>
                        <span className="text-sm font-semibold text-purple-700">+{(value * REFERRAL_REWARD).toFixed(2)}</span>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-2xl border border-purple-100 bg-purple-50/60 px-4 py-3 text-center text-sm font-semibold text-purple-700">
                    Live earnings update every time a friend joins ⚡️
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Steps Section */}
          <StepsSection
            title="3 simple steps to earn together"
            subtitle="Invite, activate, reward — repeat as many times as you want."
            steps={REFERRAL_STEPS}
            columns={3}
          />

          {/* Revenue Calculator */}
          <RevenueCalculator
            title="Estimate your referral rewards"
            subtitle="Adjust the sliders to see how much you could earn with different invite counts."
            rewardPerUnit={REFERRAL_REWARD}
            unitLabel="Friends"
            minValue={5}
            maxValue={200}
            step={5}
            defaultValue={25}
          />

          {/* Testimonials */}
          <TestimonialsSection
            title="Creators already earning more"
            subtitle="Hear it directly from the community turning invites into rewards."
            testimonials={REFERRAL_TESTIMONIALS}
            columns={2}
            variant="card"
          />

          {/* FAQ */}
          <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            className="space-y-10"
          >
            <FAQSection
              badgeLabel="FAQ"
              title="Everything you need to know"
              subtitle="Transparent from invite to payout."
              faqs={REFERRAL_FAQS}
            />
          </motion.section>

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
