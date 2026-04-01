'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Crown, Shield, BarChart3, Zap, ArrowRight } from 'lucide-react';

import SettingsSection from '@/components/(app)/settings/SettingsSection';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { UserSettingsData } from '@/lib/(app)/userSettingsData';

export type PremiumSettingsClientProps = {
  premium: UserSettingsData['premium'];
};

export default function PremiumSettingsClient({ premium }: PremiumSettingsClientProps) {
  const variants = useAccessibleVariants();

  // TODO: For future Supabase integration
  // - Fetch subscription details from Supabase (plan, billing date, auto-renew)
  // - Add mutation handlers for plan changes/cancellation if needed
  // - Currently display-only; upgrade CTA links to /premium page

  const planLabel = premium.currentPlan === 'premium' ? 'Premium' : 'Free';
  const planTagline = premium.currentPlan === 'premium' ? 'Full experience' : 'Base experience';
  const billingText =
    premium.currentPlan === 'premium' && premium.nextBillingDate
      ? `Next billing: ${premium.nextBillingDate}`
      : 'Next billing: N/A (Free plan)';

  return (
    <motion.div
      id="settings-panel-premium"
      role="tabpanel"
      aria-labelledby="settings-tab-premium"
      tabIndex={0}
      variants={variants.staggerContainer}
      initial="hidden"
      animate="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="space-y-5 sm:space-y-6"
    >
      {/* Current plan */}
      <motion.div 
        variants={variants.fadeInUp(10)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <SettingsSection
          title="Current plan"
          description="Understand what your current plan provides and manage billing."
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/60">Plan</p>
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white">
                <span className="rounded-full bg-gray-200 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gray-700 dark:bg-white/10 dark:text-white/80">
                  {planLabel}
                </span>
                <span className="text-[11px] text-gray-600 dark:text-white/70">{planTagline}</span>
              </div>
              <p className="mt-3 text-xs text-gray-600 dark:text-white/70 sm:text-sm">
                {premium.currentPlan === 'premium'
                  ? 'Enjoy every Premium benefit in ranked ladders and events.'
                  : "You're on the Free plan. Upgrade to unlock more rewards and insights."}
              </p>
              <p className="mt-2 text-[11px] text-gray-500 dark:text-white/60">{billingText}</p>
            </div>

            <motion.div
              className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-100 to-white p-5 text-gray-900 shadow-lg dark:border-white/10 dark:from-[#211f46] dark:via-[#161433] dark:to-[#090b1d] dark:text-white sm:w-80"
              variants={variants.fadeInUp(12)}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              tabIndex={0}
              role="group"
              aria-label={`Current plan details: ${planLabel} plan`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/60">Subscription</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">Winalia {planLabel}</p>
                  <p className="mt-1 text-xs text-gray-600 dark:text-white/70 sm:text-sm">
                    {premium.currentPlan === 'premium'
                      ? 'Active subscription with auto-renewal as configured in your billing settings.'
                      : 'Upgrade to unlock higher rewards, advanced stats, and priority support.'}
                  </p>
                </div>
                <Crown className="mt-1 h-6 w-6 text-winalia-violet" aria-hidden="true" />
              </div>
            </motion.div>
          </div>
        </SettingsSection>
      </motion.div>

      {/* Why upgrade grid */}
      <motion.div 
        variants={variants.fadeInUp(14)}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
      >
        <SettingsSection
          title="Why upgrade to Winalia Premium?"
          description="Premium is built for consistent competitors who want the best experience across rewards, analytics, and support."
        >
          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            <motion.div
              variants={variants.fadeInUp(12)}
              className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]"
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              tabIndex={0}
              role="group"
              aria-label="Higher rewards benefit"
            >
              <div className="flex items-center gap-2">
                <Crown className="h-4 w-4 text-winalia-violet" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/60">Higher rewards</p>
              </div>
              <p className="text-gray-700 dark:text-white/80">Earn increased seasonal rewards and better prize multipliers in ranked ladders and premium events.</p>
            </motion.div>

            <motion.div
              variants={variants.fadeInUp(14)}
              className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]"
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-winalia-violet" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/60">Advanced stats</p>
              </div>
              <p className="text-gray-700 dark:text-white/80">Unlock heatmaps, matchup insights, and deeper analytics so you can improve faster.</p>
            </motion.div>

            <motion.div
              variants={variants.fadeInUp(16)}
              className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]"
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-winalia-violet" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/60">Priority access</p>
              </div>
              <p className="text-gray-700 dark:text-white/80">Be first into new seasons, special events, and early testing weekends.</p>
            </motion.div>

            <motion.div
              variants={variants.fadeInUp(18)}
              className="flex flex-col gap-1.5 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]"
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            >
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-winalia-violet" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-white/60">Support & security</p>
              </div>
              <p className="text-gray-700 dark:text-white/80">Get priority support plus enhanced fraud monitoring on high-value matches and withdrawals.</p>
            </motion.div>
          </div>
        </SettingsSection>
      </motion.div>

      {/* Upgrade CTA */}
      <motion.section
        variants={variants.fadeInUp(20)}
        className="sticky bottom-4 z-20 overflow-hidden rounded-2xl bg-gradient-to-r from-winalia-violet via-winalia-rose to-orange-400 p-6 text-white shadow-[0_25px_60px_rgba(15,23,42,0.8)] sm:static sm:z-auto sm:p-8"
        aria-labelledby="premium-upgrade-cta"
        role="region"
        whileHover={{ scale: 1.01, y: -4 }}
        transition={{ type: 'spring', stiffness: 180, damping: 16 }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/80">Upgrade in seconds</p>
            <h2 id="premium-upgrade-cta" className="text-xl font-bold sm:text-2xl">
              Ready to unlock Winalia Premium?
            </h2>
            <p className="max-w-2xl text-sm text-white/90">
              Premium is billed monthly and you can cancel anytime. Your ranked progress and placements stay with you, even
              if you return to the Free plan later.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-left sm:items-start sm:text-left">
            <Link
              href="/premium"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-winalia-violet shadow-md transition hover:shadow-lg hover:brightness-105"
              aria-label="Upgrade to Winalia Premium"
            >
              Upgrade to Premium
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="text-[11px] text-white/80">You&apos;ll be redirected to the main Premium page to complete checkout.</p>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}