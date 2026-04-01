'use client';

import { useEffect, useState } from 'react';
import { ContactModal } from '@/components/(main)/contact/ContactModal';
import CTABanner from '@/components/shared/CTABanner';
import {
  MarketingHero,
  ContactOptionsSection,
  ResourcesSection,
} from '@/components/(main)';
import { CONTACT_OPTIONS, CONTACT_RESOURCES } from '@/data/mocks/mainMocks';

export default function ContactPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) {
      const header = document.querySelector('header');
      if (header) {
        header.style.pointerEvents = 'auto';
      }
      return;
    }

    const header = document.querySelector('header');
    const previousOverflow = document.body.style.overflow;
    const previousPointerEvents = header?.style.pointerEvents;

    document.body.style.overflow = 'hidden';
    document.body.click();
    if (header) {
      header.style.pointerEvents = 'none';
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      if (header) {
        header.style.pointerEvents = previousPointerEvents ?? '';
      }
    };
  }, [isModalOpen]);

  const contactOptionsWithModal = CONTACT_OPTIONS.map((option) => ({
    ...option,
    onClick: option.title === 'Email our support team' ? () => setIsModalOpen(true) : undefined,
  }));

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-24">
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          <MarketingHero
            title="Get in touch with our team"
            subtitle="We're here to help with account issues, technical support, partnerships, and any questions about competitive gaming on Winalia."
            primaryCta={{
              text: 'Contact support',
              onClick: () => setIsModalOpen(true),
            }}
          />

          <ContactOptionsSection
            title="How can we help you?"
            options={contactOptionsWithModal}
          />

          <ResourcesSection
            title="Everything you need to get started"
            resources={CONTACT_RESOURCES}
          />

          <CTABanner />
        </div>
      </div>

      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
