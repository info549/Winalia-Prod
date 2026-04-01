'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AnimatedGradientButton from './AnimatedGradientButton';
import { sectionVariants, childVariants, sectionViewport } from '@/components/shared/AnimationConfig';

const FLOATING_DOTS = [
  {
    id: 1,
    size: 'w-4 h-4',
    top: '10%',
    left: '10%',
    x: [0, 10, -8, 6, 0],
    y: [0, -12, 6, -8, 0],
    scale: [0.95, 1.2, 1, 1.15, 0.95],
    duration: 9,
  },
  {
    id: 2,
    size: 'w-6 h-6',
    bottom: '15%',
    right: '15%',
    x: [0, -12, 9, -6, 0],
    y: [0, 10, -14, 8, 0],
    scale: [1, 1.15, 0.95, 1.1, 1],
    duration: 11,
  },
  {
    id: 3,
    size: 'w-3 h-3',
    top: '30%',
    right: '8%',
    x: [0, -6, 4, -4, 0],
    y: [0, -8, 5, -6, 0],
    scale: [1, 1.18, 0.98, 1.12, 1],
    duration: 8,
  },
  {
    id: 4,
    size: 'w-5 h-5',
    bottom: '40%',
    left: '12%',
    x: [0, 12, -10, 8, 0],
    y: [0, 8, -12, 6, 0],
    scale: [1, 1.14, 0.97, 1.1, 1],
    duration: 10,
  },
];

export default function CTABanner() {
  return (
    <section>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="relative mx-auto overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 px-8 py-14 text-center shadow-2xl sm:px-12 sm:py-16 lg:px-20 lg:py-20"
      >
        <motion.div
          className="absolute top-0 left-0 h-64 w-64 rounded-full bg-purple-400 opacity-30 blur-3xl sm:h-80 sm:w-80"
          animate={{
            opacity: [0.2, 0.35, 0.2],
            scale: [0.95, 1.05, 0.95],
            x: [-12, 10, -12],
            y: [-10, 6, -10],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-pink-400 opacity-30 blur-3xl sm:h-[400px] sm:w-[400px]"
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1.05, 0.95, 1.05],
            x: [16, -18, 16],
            y: [12, -10, 12],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-5 blur-3xl sm:h-[500px] sm:w-[500px]"
          animate={{
            scale: [0.95, 1.04, 0.95],
            opacity: [0.04, 0.08, 0.04],
            x: [0, -12, 12, 0],
            y: [0, 8, -8, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-[12%] right-[18%] h-20 w-20 rounded-full bg-purple-300/70 blur-2xl"
          animate={{
            x: [0, -20, 0, 18, 0],
            y: [0, -12, 8, -10, 0],
            opacity: [0.55, 0.8, 0.6, 0.75, 0.55],
            scale: [0.95, 1.08, 0.98, 1.05, 0.95],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/20"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-r from-white/10 via-white/0 to-white/10"
          style={{ backgroundSize: '220% 100%' }}
          animate={{ backgroundPosition: ['-40% 50%', '140% 50%', '-40% 50%'] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        />

        <motion.div
          className="relative z-10"
          variants={childVariants}
          custom={0}
        >
          <h2 className="mb-6 text-3xl font-extrabold text-white sm:text-4xl lg:text-6xl" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Ready to play smarter
            <br />
            with Winalia?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Compete, grow as a player, and turn every match into <span className="font-bold text-white">real rewards</span>.
          </p>

          <motion.div
            variants={childVariants}
            custom={0.05}
          >
            <AnimatedGradientButton 
              href="/signup" 
              size="lg" 
              variant="white"
            >
              <span className="flex items-center gap-2">Get started <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" /></span>
            </AnimatedGradientButton>
          </motion.div>
        </motion.div>

        {FLOATING_DOTS.map((dot) => (
          <motion.span
            key={dot.id}
            className={`absolute rounded-full bg-white ${dot.size}`}
            style={{ top: dot.top, bottom: dot.bottom, left: dot.left, right: dot.right }}
            animate={{
              scale: dot.scale,
              opacity: [0.7, 1, 0.85, 1, 0.7],
              x: dot.x,
              y: dot.y,
            }}
            transition={{ duration: dot.duration, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}

        <motion.span
          className="pointer-events-none absolute inset-0"
          animate={{ opacity: [0.3, 0.45, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
