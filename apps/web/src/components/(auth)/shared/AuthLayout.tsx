'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { fadeUp } from '@/components/shared/AnimationConfig';

interface AuthLayoutProps {
  children: React.ReactNode;
  headerAction?: {
    label: string;
    href: string;
  };
  showSideImage?: boolean;
  sideImageSrc?: string;
}

export default function AuthLayout({
  children,
  headerAction,
  showSideImage = false,
  sideImageSrc = '/winalia-main-9.16.png',
}: AuthLayoutProps) {
  if (showSideImage) {
    return (
      <div className="relative h-screen overflow-hidden">
        <div aria-hidden className="fixed inset-0 -z-30 bg-gradient-to-br from-white via-purple-50/40 to-rose-50/30" />
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,_rgba(116,20,255,0.08),_transparent_55%)]"
          animate={{ opacity: [0.65, 0.85, 0.65], scale: [1, 1.03, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,_rgba(201,31,181,0.08),_transparent_60%)]"
          animate={{ opacity: [0.5, 0.75, 0.5], scale: [1.02, 1.05, 1.02] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        />

        <div className="relative flex h-screen w-full flex-col overflow-hidden lg:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative hidden w-full overflow-hidden lg:flex lg:w-1/2"
          >
            <Image
              src={sideImageSrc}
              alt="Winalia"
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </motion.div>

          <div className="relative flex w-full flex-1 items-center justify-center overflow-y-auto bg-white px-6 py-8 sm:px-12 lg:w-1/2 lg:overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f4ff]">
      <div aria-hidden className="fixed inset-0 -z-30 bg-[#f5f4ff]" />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(116,20,255,0.12),_transparent_55%)]"
        animate={{ opacity: [0.65, 0.85, 0.65], scale: [1, 1.03, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_bottom,_rgba(201,31,181,0.1),_transparent_60%)]"
        animate={{ opacity: [0.5, 0.75, 0.5], scale: [1.02, 1.06, 1.02] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />

      <motion.header
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative flex items-center justify-between px-4 py-4 sm:px-8 sm:py-5"
      >
        <Link href="/" className="inline-flex items-center gap-2">
          <Image
            src="/Logo/PNG/Logo/Logo couleur.png"
            alt="Winalia"
            width={120}
            height={36}
            className="h-8 w-auto"
          />
        </Link>
        {headerAction && (
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <Link
              href={headerAction.href}
              className="rounded-full border border-winalia-violet/60 bg-white px-3.5 py-1.5 text-xs font-semibold text-winalia-violet shadow-sm transition-colors hover:bg-winalia-violet hover:text-white sm:px-4 sm:text-sm"
            >
              {headerAction.label}
            </Link>
          </div>
        )}
      </motion.header>

      <main className="relative flex min-h-[calc(100vh-4.5rem)] flex-col items-center justify-center px-4 pb-10 sm:px-6">
        {children}
      </main>
    </div>
  );
}