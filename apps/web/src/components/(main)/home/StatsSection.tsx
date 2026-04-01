'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedGradientButton from "@/components/shared/AnimatedGradientButton";
import { statsVariants, childVariants, standardViewport, cardsViewport } from "@/components/shared/AnimationConfig";

const topPlayers = [
  { username: 'PhoenixRise', earnings: 14850, avatar: '/Avatars/Legendary/Drake.png' },
  { username: 'DragonSlayer', earnings: 13920, avatar: '/Avatars/Legendary/Messi.png' },
  { username: 'ThunderBolt', earnings: 12680, avatar: '/Avatars/Legendary/Eminem.png' },
  { username: 'CyberPunk', earnings: 11950, avatar: '/Avatars/Legendary/McGregor.png' },
  { username: 'NeonGhost', earnings: 10840, avatar: '/Avatars/Legendary/Neymar.png' },
  { username: 'VortexKing', earnings: 9730, avatar: '/Avatars/Legendary/LebronJames.png' },
  { username: 'PixelWarrior', earnings: 8920, avatar: '/Avatars/Legendary/Holland.png' },
  { username: 'NightHawk', earnings: 8120, avatar: '/Avatars/Legendary/Statham.png' },
  { username: 'CrimsonBlade', earnings: 7850, avatar: '/Avatars/Legendary/Shakira.png' },
  { username: 'SpecterNova', earnings: 7640, avatar: '/Avatars/Legendary/Einstein.png' },
];

const formatEarnings = (value: number) => value.toLocaleString();

export function StatsSection() {
  return (
    <section>
      <motion.div
        variants={statsVariants}
        initial="hidden"
        whileInView="visible"
        viewport={standardViewport}
        className="stats-marquee__inner"
      >
        <motion.p
          variants={childVariants}
          custom={0.05}
          className="stats-marquee__headline text-gray-900"
        >
          Join <span className="font-bold" style={{ color: '#7414FF' }}>10,000+ players</span> turning matches into rewards with Winalia
        </motion.p>

        <motion.div
          variants={childVariants}
          custom={0.1}
          className="stats-marquee__scroller"
          aria-hidden="true"
        >
          <div className="stats-marquee__track">
            {[...Array(2)].map((_, loopIndex) => (
              <div className="stats-marquee__loop" key={loopIndex}>
                {topPlayers.map((player) => (
                  <motion.div
                    key={`${loopIndex}-${player.username}`}
                    className="stats-pill"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={cardsViewport}
                    transition={{ duration: 0.5, ease: "easeOut", delay: (loopIndex * topPlayers.length + topPlayers.indexOf(player)) * 0.02 }}
                  >
                    <div className="stats-pill__avatar" aria-hidden="true">
                      <Image
                        src={player.avatar}
                        alt=""
                        width={56}
                        height={56}
                        className="stats-pill__photo"
                      />
                    </div>
                    <div className="stats-pill__info">
                      <span className="stats-pill__name">{player.username}</span>
                      <span className="stats-pill__earnings inline-flex font-semibold text-purple-700">
                        {formatEarnings(player.earnings)}                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={childVariants} custom={0.2} className="stats-marquee__cta">
          <AnimatedGradientButton href="/leaderboard" size="sm">
            See more players
          </AnimatedGradientButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
