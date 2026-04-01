'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, User, Mail, Link2, MessageSquare, ChevronDown, Users } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { AFFILIATE_PARTNER_TYPES } from '@/data/mocks/mainMocks';
import { heroVariants, heroViewport } from '@/components/shared/AnimationConfig';

export function AffiliateHeroSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    partnerType: '',
    link: '',
    comments: '',
  });
  const [isPartnerMenuOpen, setIsPartnerMenuOpen] = useState(false);
  const partnerFieldRef = useRef<HTMLDivElement | null>(null);

  const handleInputChange = (field: keyof typeof formData) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (partnerFieldRef.current && !partnerFieldRef.current.contains(event.target as Node)) {
        setIsPartnerMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePartnerSelect = (value: string) => {
    setFormData((prev) => ({ ...prev, partnerType: value }));
    setIsPartnerMenuOpen(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setFormData({ fullName: '', email: '', partnerType: AFFILIATE_PARTNER_TYPES[0], link: '', comments: '' });
  };

  return (
    <motion.section
      variants={heroVariants}
      initial="hidden"
      whileInView="visible"
      viewport={heroViewport}
      className="rounded-[32px] border border-purple-100/70 bg-gradient-to-br from-white via-purple-50/40 to-rose-50/40 p-6 sm:p-10 lg:p-12 shadow-[0_24px_65px_-35px_rgba(116,20,255,0.35)]"
    >
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100 via-purple-200 to-rose-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-purple-700">
            Affiliate Program
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
            Join the Winalia Affiliate network
          </h1>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
            Invite players, grow your influence, and earn guaranteed payouts for every new user who joins through your community.
          </p>
          <div className="space-y-4 text-left">
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">Program highlights</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Dedicated partner managers on standby.</li>
              <li>• Custom tracking links and live performance dashboards.</li>
              <li>• Instant payouts once a referral completes their first deposit.</li>
            </ul>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 underline underline-offset-4"
          >
            Prefer talking to a human? Contact our team <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex-1 w-full max-w-xl mx-auto lg:mx-0 lg:max-w-none">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-[32px] border border-white/40 bg-white p-6 shadow-2xl">
            <div>
              <label className="text-sm font-semibold text-gray-700" htmlFor="fullName">Full Name</label>
              <div className="group relative mt-2">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet" />
                <input
                  id="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange('fullName')}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 pl-11 text-sm text-gray-900 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700" htmlFor="email">Email Address</label>
              <div className="group relative mt-2">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet" />
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 pl-11 text-sm text-gray-900 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700" htmlFor="partnerType">Type of Partner</label>
              <div ref={partnerFieldRef} className="relative mt-2">
                <button
                  type="button"
                  id="partnerType"
                  onClick={() => setIsPartnerMenuOpen((prev) => !prev)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-purple-100 ${
                    isPartnerMenuOpen ? 'border-purple-300 bg-white' : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <span className="flex items-center gap-3 text-gray-900">
                    <Users className="h-4 w-4 text-purple-400" />
                    <span className={formData.partnerType ? 'text-gray-900' : 'text-gray-400'}>
                      {formData.partnerType || 'Select partner type'}
                    </span>
                  </span>
                  <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${isPartnerMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {isPartnerMenuOpen && (
                  <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-56 overflow-y-auto rounded-2xl border border-gray-200 bg-white p-1 shadow-xl">
                    {AFFILIATE_PARTNER_TYPES.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handlePartnerSelect(option)}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-2 text-left text-sm transition-colors ${
                          formData.partnerType === option ? 'bg-purple-50 text-purple-700' : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700" htmlFor="link">Referral website / social link</label>
              <div className="group relative mt-2">
                <Link2 className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet" />
                <input
                  id="link"
                  type="url"
                  required
                  value={formData.link}
                  onChange={handleInputChange('link')}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 pl-11 text-sm text-gray-900 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700" htmlFor="comments">Comments</label>
              <div className="group relative mt-2">
                <MessageSquare className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-purple-200 transition-colors duration-200 group-focus-within:text-winalia-violet" />
                <textarea
                  id="comments"
                  rows={3}
                  value={formData.comments}
                  onChange={handleInputChange('comments')}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 pl-11 text-sm text-gray-900 focus:border-purple-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>
            <AnimatedGradientButton type="submit" fullWidth>Submit application</AnimatedGradientButton>
            {isSubmitted && (
              <p className="text-center text-sm font-semibold text-purple-700">Thanks! A partner manager will reach out shortly.</p>
            )}
          </form>
        </div>
      </div>
    </motion.section>
  );
}
