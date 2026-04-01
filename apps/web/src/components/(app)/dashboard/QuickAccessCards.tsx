'use client';

import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useAccessibleVariants } from '@/constants/(app)/animations';

export type QuickAccessCardConfig = {
  title: string;
  href: string;
  iconName?: string;
  onlineCount: number;
  cardClassName?: string;
  glowClassName?: string;
  iconWrapperClassName?: string;
  iconHoverRotation?: number;
};

type QuickAccessCardsProps = {
  cards: QuickAccessCardConfig[];
  liveMatchCounts?: { winamatch: number; ranked: number };
  containerVariants?: Variants;
  cardVariants?: Variants;
};

export default function QuickAccessCards({
  cards,
  liveMatchCounts,
  containerVariants,
  cardVariants,
}: QuickAccessCardsProps) {
  const variants = useAccessibleVariants();
  const resolvedContainerVariants = containerVariants ?? variants.staggerContainer;
  const resolvedCardVariants = cardVariants ?? variants.cardEntrance;

  // Map card titles to their background images
  const getCardImage = (title: string) => {
    if (title.toLowerCase().includes('winamatch')) return '/Cash Matches.png';
    if (title.toLowerCase().includes('ranked')) return '/Ranked.png';
    return null;
  };

  const getCardImagePosition = (title: string) => {
    if (title.toLowerCase().includes('winamatch')) {
      return 'center 40%';
    }
    return 'center';
  };

  return (
    <motion.div
      variants={resolvedContainerVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-3 sm:grid-cols-2 sm:gap-4"
    >
      {cards.map((card) => {
        const bgImage = getCardImage(card.title);
        return (
          <Link href={card.href} key={card.title}>
            <motion.div
              variants={resolvedCardVariants}
              whileHover={{ y: -3, transition: { duration: 0.2, ease: "easeOut" } }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl dark:border-white/5 dark:bg-[#0b0f1c] hover:border-winalia-violet/20"
            >
              {/* Image Container - Reduced size */}
              <div className="relative w-full aspect-[5/2] overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200 dark:from-black/20 dark:to-black/40">
                {bgImage && (
                  <Image
                    src={bgImage}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    style={{ objectPosition: getCardImagePosition(card.title) }}
                    priority
                  />
                )}
                
                {/* Online Count Badge - Uses real live match counts */}
                <div className="absolute top-3 right-3">
                  <span className="flex items-center gap-2 rounded-full bg-black/90 px-3.5 py-2 text-sm font-bold text-white shadow-lg backdrop-blur-md border border-white/10">
                    <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                    {card.title.toLowerCase().includes('winamatch') 
                      ? (liveMatchCounts?.winamatch ?? card.onlineCount)
                      : card.title.toLowerCase().includes('ranked')
                        ? (liveMatchCounts?.ranked ?? card.onlineCount)
                        : card.onlineCount
                    }
                  </span>
                </div>
              </div>

              {/* Title Section - Enhanced */}
              <div className="border-t border-gray-100 bg-gradient-to-b from-white to-gray-50 px-4 py-4 dark:border-white/5 dark:from-[#0d111f] dark:to-[#080c18]">
                <h3 className="text-center text-base font-extrabold tracking-wider text-gray-900 transition-all group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-winalia-violet group-hover:to-winalia-rose dark:text-white sm:text-lg">
                  {card.title}
                </h3>
              </div>
            </motion.div>
          </Link>
        );
      })}
    </motion.div>
  );
}
