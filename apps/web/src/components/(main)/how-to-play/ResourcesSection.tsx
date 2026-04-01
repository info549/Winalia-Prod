'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { HOW_TO_PLAY_RESOURCES } from '@/data/mocks/mainMocks';
import { cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function HowToPlayResourcesSection() {
  return (
    <motion.section 
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="bg-white px-4 sm:px-6 py-16"
    >
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="mb-16 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
          Everything you need to play Winalia the right way
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HOW_TO_PLAY_RESOURCES.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <motion.div
                key={resource.title}
                variants={cardVariants}
                custom={index}
                whileHover="hover"
                className="flex flex-col items-center rounded-3xl border border-gray-100 bg-gradient-to-b from-white to-gray-50/80 p-8 text-center shadow-sm"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-lg">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{resource.title}</h3>
                <p className="mt-3 text-sm text-gray-600">{resource.description}</p>
                <Link
                  href={resource.href}
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-6 py-2 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
                >
                  {resource.cta}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
