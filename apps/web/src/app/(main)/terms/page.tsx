'use client';

import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';
import CTABanner from '@/components/shared/CTABanner';
import { heroVariants, heroViewport, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          {/* Hero Section */}
          <motion.section
            variants={heroVariants}
            initial="hidden"
            whileInView="visible"
            viewport={heroViewport}
            className="text-center"
          >
            <div className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-8 sm:p-12 shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)]">
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/10 via-transparent to-winalia-rose/10"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.45, 0.65, 0.45] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% 200%' }}
              />
              <div className="flex flex-col items-center text-center gap-6">
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
                  Terms of Service
                </h1>
                <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
                  Please read these terms carefully before using Winalia. Last updated: 15/02/2026
                </p>
              </div>
            </div>
          </motion.section>

          {/* Content */}
          <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={sectionViewport}
            className="bg-white"
          >
            <div className="max-w-4xl mx-auto space-y-8">
              {/* PDF Download Card */}
              <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50/50 to-rose-50/30 p-8 sm:p-10">
                <div className="flex flex-col items-center text-center space-y-6">
                  <div className="rounded-full bg-winalia-violet/10 p-4">
                    <FileText className="h-12 w-12 text-winalia-violet" />
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-2xl font-bold text-gray-900">Complete Terms of Service</h2>
                    <p className="text-gray-600 leading-relaxed max-w-2xl">
                      Our full Terms of Service document contains all 30 sections covering operator information, services, account management, deposits and withdrawals, KYC requirements, AML/CTF compliance, fair play rules, intellectual property, liability limitations, and dispute resolution.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <a
                      href="/Terms of Service.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-winalia-violet px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-winalia-violet/90 transition-all duration-200 hover:scale-105"
                    >
                      <FileText className="h-5 w-5" />
                      View PDF
                    </a>
                    <a
                      href="/Terms of Service.pdf"
                      download
                      className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-winalia-violet bg-white px-8 py-4 text-base font-semibold text-winalia-violet hover:bg-purple-50 transition-all duration-200"
                    >
                      <Download className="h-5 w-5" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900">Key Highlights</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Operator</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Winalia is operated by Avenis, a French SAS registered in Paris, France (RCS 942 368 895).
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Skill-Based Gaming</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Winalia provides skill-based competitive gaming services including WinaMatch and Ranked competitions.
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Dual Balance System</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Winalia operates with W-Coins (playable balance) and Withdrawable Balance (net winnings in €).
                    </p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Compliance</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      KYC verification and AML/CTF compliance measures apply to withdrawals and certain platform features.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Section */}
              <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Us</h2>
                <p className="text-gray-600 mb-4">
                  For any questions about these Terms or our services:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p className="font-semibold text-gray-900">Winalia / Avenis</p>
                  <p>60 rue François 1er</p>
                  <p>75008 Paris, France</p>
                  <p className="mt-3">
                    Email: <a href="mailto:support@winalia.gg" className="text-winalia-violet hover:underline font-semibold">support@winalia.gg</a>
                  </p>
                </div>
              </div>

            </div>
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
