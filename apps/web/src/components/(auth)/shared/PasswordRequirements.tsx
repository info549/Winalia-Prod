'use client';

import { motion } from 'framer-motion';
import { fadeUp } from '@/components/shared/AnimationConfig';

interface PasswordRequirementsProps {
  className?: string;
}

export default function PasswordRequirements({ className }: PasswordRequirementsProps) {
  return (
    <motion.ul
      variants={fadeUp}
      className={`space-y-1.5 rounded-2xl border border-purple-50 bg-purple-50/40 px-4 py-3 text-xs text-gray-500 ${className || ''}`}
    >
      <li>• At least 8 characters</li>
      <li>• One uppercase letter</li>
      <li>• One lowercase letter</li>
      <li>• One number</li>
      <li>• One special character (!@#$%^&* etc.)</li>
    </motion.ul>
  );
}