'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  childVariants,
  sectionVariants,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

interface SocialProofSectionProps {
  title: string;
  subtitle?: string;
  logos: Array<{
    name: string;
    src: string;
    width?: number;
    height?: number;
  }>;
}

export default function SocialProofSection({
  title,
  subtitle,
  logos,
}: SocialProofSectionProps) {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-8"
    >
      <motion.div variants={childVariants} className="flex flex-col items-center text-center gap-3">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
        {subtitle && <p className="max-w-2xl text-base text-gray-600">{subtitle}</p>}
      </motion.div>

      <motion.div
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
      >
        {logos.map((logo) => (
          <div
            key={logo.name}
            className="grayscale opacity-60 transition hover:grayscale-0 hover:opacity-100"
          >
            <Image
              src={logo.src}
              alt={logo.name}
              width={logo.width ?? 120}
              height={logo.height ?? 40}
              className="h-auto w-auto"
            />
          </div>
        ))}
      </motion.div>
    </motion.section>
  );
}
