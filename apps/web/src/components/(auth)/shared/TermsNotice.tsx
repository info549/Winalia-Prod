'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { fadeUp } from '@/components/shared/AnimationConfig';

interface TermsNoticeProps {
  className?: string;
}

export default function TermsNotice({ className }: TermsNoticeProps) {
  return (
    <motion.p
      variants={fadeUp}
      className={`rounded-2xl border border-purple-50 bg-purple-50/40 p-4 text-sm leading-relaxed text-gray-600 ${className || ''}`}
    >
      By signing up, you are creating a Winalia account, and you agree to Winalia{' '}
      <Link href="/terms" className="font-semibold text-winalia-violet transition-colors hover:text-winalia-rose">
        Terms of Use
      </Link>{' '}
      and{' '}
      <Link href="/privacy" className="font-semibold text-winalia-violet transition-colors hover:text-winalia-rose">
        Privacy Policy
      </Link>
      . You also confirm that you are at least 18 years old.
    </motion.p>
  );
}