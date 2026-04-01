'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeUp, staggerContainer } from '@/components/shared/AnimationConfig';

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  showLogo?: boolean;
}

export default function AuthCard({ title, subtitle, children, showLogo = true }: AuthCardProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      className="relative w-full max-w-md rounded-3xl bg-white px-6 py-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:px-8 sm:py-10"
    >
      <motion.div variants={fadeUp} className="flex flex-col items-center gap-4 sm:gap-6">
        {showLogo && (
          <Image
            src="/images/logo-icon.png"
            alt="Winalia icon"
            width={56}
            height={56}
            className="h-10 w-10 sm:h-12 sm:w-12"
            unoptimized
          />
        )}
        <div className="space-y-1.5 text-center">
          <h1
            className="text-xl font-bold text-gray-900 sm:text-2xl"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {title}
          </h1>
          {subtitle && <p className="text-xs text-gray-500 sm:text-sm">{subtitle}</p>}
        </div>
      </motion.div>
      <div className="mt-6 sm:mt-8">{children}</div>
    </motion.div>
  );
}