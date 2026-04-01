'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Quote, Star } from 'lucide-react';
import {
  childVariants,
  cardVariants,
  sectionVariants,
  sectionViewport,
} from '@/components/shared/AnimationConfig';

interface Testimonial {
  quote: string;
  author?: string;
  name?: string;
  role?: string;
  avatar?: string;
  rating?: number;
}

interface TestimonialsSectionProps {
  title: string;
  subtitle?: string;
  testimonials: Testimonial[];
  columns?: 2 | 3;
  variant?: string;
}

export default function TestimonialsSection({
  title,
  subtitle,
  testimonials,
  columns = 3,
}: TestimonialsSectionProps) {
  const gridCols = columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="flex flex-col items-center text-center gap-3">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h2>
        {subtitle && <p className="max-w-3xl text-base text-gray-600">{subtitle}</p>}
      </motion.div>

      <motion.div
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        className={`grid gap-6 ${gridCols}`}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={`${testimonial.author}-${index}`}
            variants={cardVariants}
            custom={{ delay: index * 0.05 }}
            className="flex flex-col gap-4 rounded-2xl border border-purple-100/70 bg-white/95 p-6 shadow-sm shadow-purple-200/40"
          >
            <Quote className="h-8 w-8 text-purple-300" />
            <p className="text-sm text-gray-700">&quot;{testimonial.quote}&quot;</p>
            
            {testimonial.rating && (
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < testimonial.rating!
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="mt-auto flex items-center gap-3">
              {testimonial.avatar ? (
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.author || testimonial.name || 'User'}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              ) : (
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-100 to-rose-100" />
              )}
              <div className="text-left">
                <div className="text-sm font-semibold text-gray-900">{testimonial.author || testimonial.name}</div>
                <div className="text-xs text-gray-500">{testimonial.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
