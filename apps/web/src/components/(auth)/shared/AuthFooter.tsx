'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { fadeUp } from '@/components/shared/AnimationConfig';

interface AuthFooterProps {
  className?: string;
}

export default function AuthFooter({ className }: AuthFooterProps) {
  return (
    <motion.footer
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`relative mt-10 flex flex-col items-center gap-2 text-[11px] text-gray-400 sm:text-xs ${className || ''}`}
    >
      <div className="flex gap-4">
        <Link href="/privacy" className="hover:text-gray-600">
          Privacy Notice
        </Link>
        <span className="text-gray-300">•</span>
        <Link href="/terms" className="hover:text-gray-600">
          Terms of Service
        </Link>
      </div>
    </motion.footer>
  );
}