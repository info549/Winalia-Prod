import { motion } from 'framer-motion';
import WCoinIcon from '@/components/shared/WCoinIcon';

interface AffiliateMilestone {
  step: number;
  label: string;
  completed: boolean;
}

interface AffiliateProgress {
  current: number;
  milestones: AffiliateMilestone[];
}

interface AffiliateUser {
  id: string;
  name: string;
  status: 'Active' | 'Pending';
  joinedDate: string;
  earnings: number;
  progress: AffiliateProgress;
}

interface AffiliateListItemProps {
  affiliate: AffiliateUser;
  isExpanded: boolean;
  onToggle: () => void;
}

export function AffiliateListItem({ affiliate, isExpanded, onToggle }: AffiliateListItemProps) {
  const progressPercentage = (affiliate.progress.current / affiliate.progress.milestones.length) * 100;

  return (
    <motion.div
      key={affiliate.id}
      initial={false}
      whileHover={{ scale: 1.01 }}
      className="overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white shadow-lg transition-all dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]"
    >
      <motion.button
        type="button"
        onClick={onToggle}
        className="w-full p-4 text-left transition-all hover:bg-gray-100 dark:hover:bg-white/5"
        whileHover={{ x: 3 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose text-sm font-bold shadow-lg"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {affiliate.name.charAt(0)}
            </motion.div>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">{affiliate.name}</p>
              <p className="text-xs text-gray-600 dark:text-white/60">Joined {affiliate.joinedDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                affiliate.status === 'Active'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-amber-500/20 text-amber-400'
              }`}
            >
              {affiliate.status}
            </span>
            {affiliate.earnings > 0 && (
              <span className="font-semibold text-gray-900 dark:text-white inline-flex items-center gap-0.5">{affiliate.earnings}<WCoinIcon size={18} /> earned</span>
            )}
          </div>
        </div>
      </motion.button>

      <motion.div
        initial={false}
        animate={{
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="border-t border-gray-200 p-4 pt-5 dark:border-white/10">
          <div className="relative px-0">
            <div className="relative flex items-center justify-between gap-2 min-h-[48px]">
              <div className="absolute left-0 right-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-gray-200 ring-1 ring-inset ring-gray-300 dark:bg-white/15 dark:ring-white/20">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: isExpanded ? `${progressPercentage}%` : 0 }}
                  transition={{ delay: 0.2, duration: 1.2, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-winalia-violet via-winalia-rose to-emerald-500 shadow-lg"
                />
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-winalia-violet/30 via-winalia-rose/30 to-emerald-400/30 blur-sm"
                  />
                )}
              </div>

              {affiliate.progress.milestones.map((milestone, index) => {
                const isCompleted = milestone.completed;
                const isActive = affiliate.progress.current === milestone.step;
                
                return (
                  <motion.div
                    key={milestone.step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: isExpanded ? 1 : 0, y: isExpanded ? 0 : 10 }}
                    transition={{ delay: 0.1 * index, duration: 0.3 }}
                    className="flex flex-1 flex-col items-center"
                  >
                    <motion.div
                      className="flex flex-col items-center"
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    >
                      <motion.div
                        className={`relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border-2 ${
                          isCompleted
                            ? 'border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                            : isActive
                            ? 'border-winalia-violet bg-winalia-violet text-white shadow-lg shadow-winalia-violet/30'
                            : 'border-gray-300 bg-gray-100 text-gray-600 dark:border-white/50 dark:bg-white/15 dark:text-white/70'
                        }`}
                        whileHover={{
                          scale: 1.1,
                          rotate: isCompleted ? 0 : [0, -5, 5, 0],
                          transition: { duration: 0.3 },
                        }}
                      >
                        {isCompleted ? (
                          <motion.span
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
                            className="text-lg font-bold"
                          >
                            ✓
                          </motion.span>
                        ) : (
                          <motion.span 
                            className="text-xs font-bold"
                            animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            {milestone.step}
                          </motion.span>
                        )}
                        {isActive && !isCompleted && (
                          <>
                            <motion.span
                              className="absolute -inset-1 rounded-xl border-2 border-winalia-violet/70"
                              animate={{ scale: [1, 1.15, 1], opacity: [1, 0.5, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                            <motion.span
                              className="absolute -inset-2 rounded-xl border border-winalia-rose/50"
                              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0, 0.5] }}
                              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                            />
                          </>
                        )}
                        {isCompleted && (
                          <motion.span
                            className="absolute inset-0 rounded-xl bg-emerald-400/40"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.3, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        )}
                      </motion.div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {affiliate.progress.milestones.map((milestone, index) => (
              <div key={`${milestone.step}-label`} className="flex flex-col items-center gap-1">
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: isExpanded ? 1 : 0, y: isExpanded ? 0 : 5 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-[10px] font-medium text-gray-600 dark:text-white/70"
                >
                  {milestone.label}
                </motion.p>
                {milestone.completed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                    className="text-[9px] font-semibold text-emerald-400"
                  >
                    ✓ Done
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}