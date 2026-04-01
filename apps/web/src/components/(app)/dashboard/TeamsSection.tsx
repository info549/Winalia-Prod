'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import type { Team } from '@/lib/(app)/teams/types';

type TeamsSectionProps = {
  teams?: Team[];
  className?: string;
};

export default function TeamsSection({ teams = [], className }: TeamsSectionProps) {
  const variants = useAccessibleVariants();
  
  // Use provided teams or fallback to empty state
  const displayTeams = teams.length > 0 ? teams : [];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={variants.fadeInUp(30)}
      className={`overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-b from-gray-50 to-white p-4 shadow-lg dark:border-white/5 dark:from-[#0d111f] dark:to-[#080c18] sm:p-6 ${className ?? ''}`}
    >
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div className="flex items-center">
          <h2 className="text-base font-bold text-gray-900 dark:text-white sm:text-lg">Your Teams</h2>
        </div>
        <Link
          href="/teams"
          className="text-xs font-medium text-winalia-rose transition-colors hover:text-winalia-violet dark:hover:text-white sm:text-sm"
        >
          Go to Teams
        </Link>
      </div>

      {displayTeams.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Users className="h-12 w-12 text-gray-400 mb-3" />
          <p className="text-sm text-gray-500 dark:text-slate-400 mb-2">No teams yet</p>
          <Link 
            href="/teams" 
            className="text-sm font-medium text-winalia-rose hover:text-winalia-violet"
          >
            Join or create a team
          </Link>
        </div>
      ) : (
        <motion.div
          variants={variants.staggerItems(0.07)}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-2.5 sm:gap-3"
        >
          {displayTeams.map((team) => (
            <motion.div
              key={team.id}
              variants={variants.cardEntrance}
              whileHover={{ y: -2, x: 2, transition: { duration: 0.2 } }}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md dark:border-white/10 dark:bg-[#11172b] dark:hover:border-white/20 dark:hover:bg-[#141d35]"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-lg shadow-winalia-violet/20 sm:h-10 sm:w-10">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">{team.name}</p>
                    <span className="text-xs text-gray-500 dark:text-slate-400">[{team.tag}]</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    {team.wins}W - {team.losses}L • Rank #{team.rank}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {team.members.slice(0, 3).map((m) => (
                    <div
                      key={m.id}
                      className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-winalia-violet to-winalia-rose text-[10px] font-bold text-white dark:border-[#11172b]"
                    >
                      {m.username.charAt(0).toUpperCase()}
                    </div>
                  ))}
                  {team.members.length > 3 && (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gray-500 text-[10px] font-bold text-white dark:border-[#11172b]">
                      +{team.members.length - 3}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
