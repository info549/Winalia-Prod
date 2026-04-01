'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProtectedLink from '@/components/shared/ProtectedLink';
import { heroVariants, heroViewport } from '@/components/shared/AnimationConfig';

const playerAvatars = [
  '/Avatars/Legendary/Drake.png',
  '/Avatars/Legendary/Messi.png',
  '/Avatars/Legendary/Eminem.png',
  '/Avatars/Legendary/McGregor.png',
  '/Avatars/Legendary/Neymar.png',
  '/Avatars/Legendary/LebronJames.png',
  '/Avatars/Legendary/Holland.png',
  '/Avatars/Legendary/Statham.png',
  '/Avatars/Legendary/Shakira.png',
  '/Avatars/Legendary/Einstein.png',
  '/Avatars/Legendary/Brady.png',
  '/Avatars/Legendary/Jake Paul.png',
  '/Avatars/Legendary/Kendrick Lamar.png',
  '/Avatars/Legendary/Dicaprio.png',
  '/Avatars/Legendary/Stark.png',
];

export function BattlePassHeroSection() {
  return (
    <motion.section
      variants={heroVariants}
      initial="hidden"
      whileInView="visible"
      viewport={heroViewport}
      className="relative overflow-hidden rounded-[40px] border border-purple-100/80 bg-gradient-to-br from-white via-purple-50/50 to-rose-50/60 p-8 sm:p-12 shadow-[0_30px_90px_-50px_rgba(116,20,255,0.45)]"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/10 via-transparent to-winalia-rose/10"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundSize: '200% 200%' }}
      />
      <div className="flex flex-col items-center text-center gap-6">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
          Play. Level Up. Win real rewards.
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
          Every match earns you XP. Every level unlocks coins, avatars, and cash prizes. Free rewards for everyone—go Premium for double the loot.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <ProtectedLink href="/winamatch">
            <span className="flex items-center gap-2">
              Start playing <ArrowRight className="h-5 w-5" />
            </span>
          </ProtectedLink>
        </div>

        <div className="flex -space-x-3">
          {playerAvatars.slice(0, 8).map((avatar, index) => (
            <div
              key={avatar}
              className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-md"
              style={{ zIndex: 10 - index }}
            >
              <img src={avatar} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-purple-100 text-xs font-semibold text-purple-700 shadow-md">
            +2k
          </div>
        </div>
        <p className="text-sm text-gray-500">Join 2,000+ players already earning rewards</p>
      </div>
    </motion.section>
  );
}
