'use client';

import { motion } from 'framer-motion';
import { Award, TrendingUp, ChevronRight } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';

type YourRankingCardProps = {
  rank: number | null;
  division: string;
  elo: number;
  weeklyChange: number;
};

export default function YourRankingCard({ rank, division, elo, weeklyChange }: YourRankingCardProps) {
  const variants = useAccessibleVariants();
  
  const displayRank = rank ? `#${rank}` : 'Unranked';
  const rankColor = rank ? 'text-3xl font-bold' : 'text-2xl font-bold text-white/70';

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(8)}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-winalia-violet to-winalia-rose p-6 text-white shadow-2xl"
    >
      <motion.div 
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: 'linear' 
        }}
        className="absolute inset-0 opacity-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PGZlQ29tcG9zaXRlIGluPSJTb3VyY2VHcmFwaGljIiBvcGVyYXRvcj0iaW4iIGluMj0iQmFja2dyb3VuZEltYWdlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDciLz48L3N2Zz4=')]"
      />
      
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md"
          >
            <Award className="h-8 w-8" />
          </motion.div>
          <div>
            <p className="text-sm font-medium text-white/80">Your Current Ranking</p>
            <p className={rankColor}>{displayRank}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-sm text-white/70">{division} Division</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium">{elo.toLocaleString()} Elo</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:items-end gap-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-sm text-emerald-300">
              <TrendingUp className="h-4 w-4" />
              +{weeklyChange} this week
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-winalia-violet shadow-lg transition-colors hover:bg-white/90"
          >
            View Full Stats
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>

      {/* Decorative elements */}
      <motion.div 
        animate={{ 
          opacity: [0.5, 0.7, 0.5],
          scale: [1, 1.1, 1] 
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-0 right-0 h-48 w-48 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/10 blur-3xl"
      />
    </motion.div>
  );
}
