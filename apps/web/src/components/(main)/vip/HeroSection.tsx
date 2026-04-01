'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Crown } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { heroVariants, cardVariants, heroViewport } from '@/components/shared/AnimationConfig';

const heroHighlights = [
  { label: 'Free trial', value: '1 month', meta: 'Premium access' },
  { label: 'Cancel anytime', value: 'No commitment', meta: 'Cancel anytime' },
  { label: 'Exclusive features', value: 'All tiers', meta: 'VIP only' },
];

export function VIPHeroSection() {
  return (
    <motion.section 
      variants={heroVariants}
      initial="hidden"
      whileInView="visible"
      viewport={heroViewport}
      className="w-full"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={heroVariants}
          className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/40 to-rose-50/60 p-8 sm:p-12 shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)]"
        >
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/10 via-transparent to-winalia-rose/10"
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.35, 0.5, 0.35] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundSize: '200% 200%' }}
          />
          <div className="flex flex-col items-center text-center gap-6">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl" style={{ fontFamily: 'Nunito, sans-serif' }}>
              The best of Winalia.
              <span className="block text-gray-900">Esports without limits.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base text-gray-600 sm:text-lg">
              Zero tipping fees, faster withdrawals, boosted rewards, and exclusive perks—choose the plans that grow with your needs.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <AnimatedGradientButton size="lg" href="#plans">
                <span className="flex items-center gap-2">
                  Get Winalia Premium for 0                  <Crown className="h-5 w-5" />
                </span>
              </AnimatedGradientButton>
              <Link
                href="#compare"
                className="inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/70 px-6 py-3 text-sm font-semibold text-purple-700 shadow-sm backdrop-blur transition hover:border-purple-300"
              >
                Compare plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 w-full max-w-4xl">
              {heroHighlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  variants={cardVariants}
                  custom={index}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-white/80 bg-white/80 p-5 text-center shadow-sm backdrop-blur"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-purple-600">{item.label}</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">{item.value}</p>
                  <p className="text-sm text-gray-500">{item.meta}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
