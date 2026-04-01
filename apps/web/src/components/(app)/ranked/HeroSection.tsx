'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import HeroQueueInfo from './HeroQueueInfo';
import ProgressCard from './ProgressCard';

type HeroSectionProps = {
  heroQueue: {
    mode: string;
    mapCode: string;
    region: string;
    platform: string;
    rank: string;
    elo: number;
    streak: string;
  };
  progressToNextDivision: number;
  nextDivision: string;
  onFindMatch: () => void;
  isMutating: boolean;
  isLoading: boolean;
  getDivisionBadgeSrc: (division: string) => string | undefined;
};

export default function HeroSection({
  heroQueue,
  progressToNextDivision,
  nextDivision,
  onFindMatch,
  isMutating,
  isLoading,
  getDivisionBadgeSrc,
}: HeroSectionProps) {
  const variants = useAccessibleVariants();

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(10)}
      className="text-slate-900 dark:text-white"
    >
      <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[60%_40%]">
        <div className="order-2 flex flex-col gap-6 lg:order-1">
          <div className="flex flex-wrap items-start gap-4">
            <div className="space-y-3">
              <div className="space-y-1.5">
                <h1 className="text-3xl font-bold leading-snug sm:text-4xl">{heroQueue.mode}</h1>
                <p className="text-sm text-slate-500 dark:text-white/70">
                  Map code{' '}
                  <span className="font-semibold tracking-wider text-slate-900 dark:text-white">
                    {heroQueue.mapCode}
                  </span>
                </p>
                <p className="text-sm text-slate-500 dark:text-white/60">
                  {heroQueue.region} • {heroQueue.platform}
                </p>
              </div>
            </div>
          </div>

          <HeroQueueInfo
            rank={heroQueue.rank}
            elo={heroQueue.elo}
            streak={heroQueue.streak}
            getDivisionBadgeSrc={getDivisionBadgeSrc}
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-[40px] bg-gradient-to-r from-winalia-violet via-winalia-rose to-winalia-violet p-1 shadow-[0_20px_65px_-30px_rgba(168,85,247,0.65)]"
          >
            <AnimatedGradientButton
              size="lg"
              fullWidth
              onClick={onFindMatch}
              disabled={isMutating || isLoading}
              className="rounded-[36px] px-4 py-4 text-base"
            >
              {isMutating ? 'Matching...' : 'Find match'}
            </AnimatedGradientButton>
          </motion.div>

          <ProgressCard
            currentRank={heroQueue.rank}
            nextDivision={nextDivision}
            progress={progressToNextDivision}
            progressChange="62% → 71%"
          />
        </div>

        <motion.div
          variants={variants.fadeInUp(4)}
          className="order-1 flex w-full justify-center lg:order-2"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex w-full max-w-[320px] sm:max-w-[480px] lg:max-w-[640px] items-center justify-center"
          >
            <div className="absolute inset-0 -z-10 blur-3xl bg-[radial-gradient(circle,_rgba(255,176,0,0.25),_transparent_70%)]" />
            <Image
              src="/Ranked main page.png"
              alt="Ranked hero trophy illustration"
              width={640}
              height={640}
              className="h-auto w-full max-w-[580px] object-contain drop-shadow-[0_25px_55px_rgba(255,183,77,0.45)]"
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
