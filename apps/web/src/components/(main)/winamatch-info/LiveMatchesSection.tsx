'use client';

import { motion } from 'framer-motion';
import { Clock, Trophy, Shield } from 'lucide-react';
import ProtectedLink from '@/components/shared/ProtectedLink';
import { LIVE_WINA_MATCHES } from '@/data/mocks/mainMocks';
import { childVariants, cardVariants, sectionVariants, sectionViewport } from '@/components/shared/AnimationConfig';

export function WinaMatchLiveSection() {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={sectionViewport}
      className="space-y-10"
    >
      <motion.div variants={childVariants} className="text-center">
        <h2 className="text-4xl font-bold sm:text-5xl">Live WinaMatch</h2>
        <p className="mt-2 text-base text-gray-600 max-w-2xl mx-auto">Simple, flexible, click-worthy. Luminous Winalia.</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {LIVE_WINA_MATCHES.map((match, index) => (
          <motion.div
            key={`${match.title}-${index}`}
            variants={cardVariants}
            custom={index}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative overflow-hidden rounded-3xl bg-purple-50/90 p-6 shadow-lg"
          >
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/5 via-transparent to-winalia-rose/5"
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
              style={{ backgroundSize: '200% 200%', willChange: 'background-position, opacity' }}
            />
            
            <div className="flex items-center justify-between mb-6 gap-4">
              <h3 className="flex-1 text-xl font-bold text-gray-900 text-left">{match.title}</h3>
              <div className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 shadow-sm">
                <Clock className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-semibold text-gray-700">{match.timeLeft}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="rounded-xl bg-white/70 p-3 text-center backdrop-blur-sm">
                <p className="text-xs text-gray-500">Entry</p>
                <p className="text-lg font-bold text-gray-900">{match.access}</p>
              </div>
              <div className="rounded-xl bg-white/70 p-3 text-center backdrop-blur-sm">
                <Trophy className="mx-auto h-5 w-5 text-purple-600" />
                <p className="text-lg font-bold text-gray-900">{match.winnings}</p>
              </div>
              <div className="rounded-xl bg-white/70 p-3 text-center backdrop-blur-sm">
                <Shield className="mx-auto h-5 w-5 text-purple-600" />
                <p className="text-sm font-semibold text-gray-900">{match.platform}</p>
              </div>
            </div>

            <ProtectedLink href="/winamatch" fullWidth>
              Join Match
            </ProtectedLink>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
