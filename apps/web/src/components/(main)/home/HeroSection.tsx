'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Trophy, Wallet } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import { heroVariants, columnVariants, heroViewport } from '@/components/shared/AnimationConfig';

export function HeroSection() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const headlines = ['Turn Every Game', 'Turn Every Match'];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white pt-16 pb-12 sm:pt-20 sm:pb-16">
      <motion.div
        variants={heroVariants}
        initial="hidden"
        whileInView="visible"
        viewport={heroViewport}
        className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center"
      >
        <motion.div
          variants={columnVariants}
          custom={{ delay: 0, offset: 0 }}
          className="space-y-6 text-center lg:text-left"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
            Turn Every{' '}
            <span className="bg-gradient-to-r from-winalia-violet to-winalia-rose bg-clip-text text-transparent">
              {headlines[headlineIndex].split(' ')[2]}
            </span>{' '}
            into Rewards
          </h1>
          <h2 className="text-xl font-semibold text-gray-700 sm:text-2xl">
            Get rewarded for playing Fortnite by competing in WinaMatch or Ranked and earning real prizes every time you play.
          </h2>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <AnimatedGradientButton href="/signup">
              Get started
            </AnimatedGradientButton>
          </div>
        </motion.div>

        <motion.div
          variants={columnVariants}
          custom={{ delay: 0.1, offset: -64 }}
          className="relative w-full max-w-xl mx-auto lg:mx-0 lg:self-center lg:translate-x-4 xl:translate-x-10"
        >
          <div className="hero-showcase">
            <div className="hero-showcase__panels" aria-hidden="true">
              <div className="hero-panel hero-panel--accept">
                <span className="sr-only">Accept the WinaMatch</span>
                <div className="hero-panel__frame">
                  <div className="hero-panel__icon hero-panel__icon--accept">
                    <Gamepad2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="hero-panel__scene hero-panel__scene--accept">
                    <div className="hero-scene-card hero-scene-card--ticket">
                      <div className="hero-scene-card__top">
                        <span className="hero-pill hero-pill--primary">Incoming WinaMatch</span>
                        <span className="hero-meta">Respond in 02:15</span>
                      </div>
                      <div className="hero-scene-card__body">
                        <h3 className="hero-scene-card__title">vs. ShadowStrike</h3>
                        <p className="hero-scene-card__subtitle">Best of 3 · Fortnite · PC</p>
                        <div className="hero-progress hero-progress--active" aria-hidden="true" />
                      </div>
                      <div className="hero-scene-card__foot">
                        <span className="hero-chip hero-chip--primary">25 stake</span>
                        <span className="hero-chip hero-chip--ghost">WinaMatch</span>
                      </div>
                    </div>
                    <div className="hero-scene-tiles">
                      <span className="hero-tile hero-tile--solid" />
                      <span className="hero-tile" />
                      <span className="hero-tile hero-tile--muted" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-panel hero-panel--win">
                <span className="sr-only">Win the WinaMatch</span>
                <div className="hero-panel__frame">
                  <div className="hero-panel__icon hero-panel__icon--win">
                    <Trophy className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="hero-panel__scene hero-panel__scene--win">
                    <div className="hero-scene-card hero-scene-card--victory">
                      <div className="hero-scene-card__top">
                        <span className="hero-pill hero-pill--rose">Victory secured</span>
                        <span className="hero-meta hero-meta--light">+18 ranked pts</span>
                      </div>
                      <div className="hero-scoreboard">
                        <span className="hero-scoreboard__value hero-scoreboard__value--lead">2</span>
                        <span className="hero-scoreboard__divider" />
                        <span className="hero-scoreboard__value">0</span>
                      </div>
                      <div className="hero-progress-row">
                        <span className="hero-progress hero-progress--lead" aria-hidden="true" />
                        <span className="hero-progress" aria-hidden="true" />
                      </div>
                      <div className="hero-scene-card__foot">
                        <span className="hero-chip hero-chip--gold">MVP</span>
                        <span className="hero-chip hero-chip--ghost">Flawless round</span>
                      </div>
                    </div>
                    <div className="hero-confetti-band">
                      <span className="hero-confetti-band__spark" />
                      <span className="hero-confetti-band__spark hero-confetti-band__spark--delay" />
                      <span className="hero-confetti-band__spark" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-panel hero-panel--payout">
                <span className="sr-only">See your balance credited</span>
                <div className="hero-panel__frame">
                  <div className="hero-panel__icon hero-panel__icon--payout">
                    <Wallet className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="hero-panel__scene hero-panel__scene--payout">
                    <div className="hero-scene-card hero-scene-card--payout">
                      <div className="hero-scene-card__top">
                        <span className="hero-pill hero-pill--solid">Balance credited</span>
                        <span className="hero-meta">Wallet sync complete</span>
                      </div>
                      <div className="hero-balance-block">
                        <span className="hero-amount">+50.00</span>
                        <span className="hero-amount__caption">WinaMatch reward</span>
                      </div>
                      <div className="hero-progress hero-progress--wallet" aria-hidden="true" />
                      <div className="hero-scene-card__foot">
                        <span className="hero-chip hero-chip--primary">Instant</span>
                        <span className="hero-chip hero-chip--ghost">Ledger sync</span>
                      </div>
                    </div>
                    <div className="hero-sparkline">
                      <span className="hero-sparkline__bar" />
                      <span className="hero-sparkline__bar hero-sparkline__bar--delay" />
                      <span className="hero-sparkline__bar" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
