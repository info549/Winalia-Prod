'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Eye, Star, ExternalLink, Clock } from 'lucide-react';
import { type TwitchStream, formatViews, formatStreamDuration } from '@/data/mocks/watchMocks';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type LiveStreamCardProps = {
  stream: TwitchStream;
  index?: number;
};

export default function LiveStreamCard({ stream, index = 0 }: LiveStreamCardProps) {
  const variants = useAccessibleVariants();

  const handleClick = () => {
    window.open(stream.streamer.twitchUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      variants={variants.fadeInUp(index * 2)}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={handleClick}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d1629] dark:to-[#0a0f1d]"
      role="button"
      tabIndex={0}
      aria-label={`Watch ${stream.streamer.displayName} on Twitch: ${stream.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="relative aspect-video">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/5 dark:from-red-500/20 dark:to-orange-500/10" />
        <Image
          src={stream.thumbnail}
          alt={stream.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 50vw"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/Avatars/Legendary/Drake.png';
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 dark:bg-black/30">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#9146FF] shadow-lg"
          >
            <ExternalLink className="h-6 w-6 text-white" aria-hidden />
          </motion.div>
        </div>
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-bold text-white shadow-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" aria-hidden />
          LIVE
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-lg bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
          <Clock className="h-3 w-3" aria-hidden />
          {formatStreamDuration(stream.startedAt)}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
          <Eye className="h-3 w-3" aria-hidden />
          {formatViews(stream.viewerCount)} watching
        </div>
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 font-semibold text-gray-900 transition-colors group-hover:text-winalia-violet dark:text-white">
          {stream.title}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <div className="relative h-6 w-6 overflow-hidden rounded-full ring-2 ring-red-500/50">
            <Image
              src={stream.streamer.avatar}
              alt={stream.streamer.displayName}
              fill
              className="object-cover"
              sizes="24px"
            />
          </div>
          <span className="text-sm text-gray-700 dark:text-white/70">{stream.streamer.displayName}</span>
          {stream.streamer.verified && (
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-label="Verified" />
          )}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {stream.gameMode && (
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-700 dark:bg-white/10 dark:text-white/70">
              {stream.gameMode}
            </span>
          )}
          {stream.rankTier && (
            <span className="rounded-full bg-winalia-violet/10 px-2 py-0.5 text-[10px] font-medium text-winalia-violet dark:bg-winalia-violet/20">
              {stream.rankTier}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
