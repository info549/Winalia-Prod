'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { RANKED_INFO_BOXES } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function RankedInfoBoxesSection() {
  return (
    <motion.section
      id="boxes"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Everything you need</h2>
        <p className="mt-3 text-base text-gray-600">Learn the rules, strategies, and more.</p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-3">
        {RANKED_INFO_BOXES.map((box, index) => {
          const Icon = box.icon;
          const gradientMap: Record<string, string> = {
            'from-blue-600 to-blue-400': 'linear-gradient(to bottom right, rgb(37, 99, 235), rgb(96, 165, 250))',
            'from-purple-600 to-purple-400': 'linear-gradient(to bottom right, rgb(147, 51, 234), rgb(192, 132, 252))',
            'from-amber-500 to-amber-300': 'linear-gradient(to bottom right, rgb(245, 158, 11), rgb(252, 211, 77))',
          };
          return (
            <motion.div
              key={box.title}
              variants={cardVariants}
              custom={index}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <Link
                href={box.href}
                className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <div 
                  className="flex h-14 w-14 items-center justify-center rounded-xl text-white shadow-lg"
                  style={{ background: gradientMap[box.color || ''] }}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{box.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{box.description}</p>
                <span className="mt-4 text-sm font-semibold text-purple-600">{box.cta} →</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
