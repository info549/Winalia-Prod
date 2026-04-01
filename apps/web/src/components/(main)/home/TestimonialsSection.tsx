'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { sectionVariants, cardVariants, sectionViewport, cardsViewport } from '@/components/shared/AnimationConfig';

const testimonials = [
  {
    name: 'Théo Gouman',
    avatar: '/Avatars/Legendary/Drake.png',
    rating: 5,
    text: 'The best platform to earn rewards while playing.',
  },
  {
    name: 'Louis - Gamez',
    avatar: '/Avatars/Legendary/Messi.png',
    rating: 5,
    text: 'Excellent platform that I highly recommend.',
  },
  {
    name: 'Romain Brunel',
    avatar: '/Avatars/Legendary/Eminem.png',
    rating: 5,
    text: 'Great platform for competitive matches and...',
  },
  {
    name: 'Nouhalla Kajout',
    avatar: '/Avatars/Legendary/McGregor.png',
    rating: 5,
    text: 'Great solution!',
  },
  {
    name: 'Jules Laublie',
    avatar: '/Avatars/Legendary/Neymar.png',
    rating: 5,
    text: 'Winalia is life-changing!',
  },
  {
    name: 'Deborah Achour',
    avatar: '/Avatars/Legendary/LebronJames.png',
    rating: 5,
    text: 'Super tool! Very user-friendly!',
  },
];

export function TestimonialsSection() {
  return (
    <section>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-8"
      >
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Their reviews speak louder than our words.
          </h2>
          <p className="text-base text-gray-600 sm:text-lg">
            Discover what our users think about Winalia
          </p>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-4"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
              <motion.div
                key={`testimonial-${index}`}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={cardsViewport}
                custom={index % testimonials.length}
                className="flex min-w-[320px] flex-col gap-4 rounded-2xl border border-gray-200 bg-white/95 p-6 shadow-sm backdrop-blur"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gray-200">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">{testimonial.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
