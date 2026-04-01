'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, ChevronLeft, ChevronRight, Trash2, DollarSign } from 'lucide-react';
import {
  matchStyles,
  lootTypes,
  teamSizes,
  teamOptions,
  coverTeammatesOptions,
  firstToOptions,
  CoinIcon,
  type FavoriteMatch,
} from './utils';

interface CreateMatchModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (matchData: any) => void;
  favoriteMatches?: FavoriteMatch[];
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
      scale: { type: 'spring', stiffness: 300, damping: 30 },
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

export default function CreateMatchModal({ open, onClose, onCreate, favoriteMatches = [] }: CreateMatchModalProps) {
  const router = useRouter();
  const userPlatform = (typeof window !== 'undefined' ? localStorage.getItem('userPlatform') : null) || 'PC';
  const userRegion = (typeof window !== 'undefined' ? localStorage.getItem('userRegion') : null) || 'EU';

  const [visibility, setVisibility] = useState<'Public' | 'Favorites' | 'Private'>('Public');
  const [currentFavoriteIndex, setCurrentFavoriteIndex] = useState(0);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [entryAmount, setEntryAmount] = useState(0);
  const [gameMode, setGameMode] = useState(matchStyles[1]);
  const [loadout, setLoadout] = useState(lootTypes[0]);
  const [teamSize, setTeamSize] = useState('1v1');
  const [firstTo, setFirstTo] = useState(1);
  const [teamSelection, setTeamSelection] = useState('Solo');
  const [coverTeammatesEntry, setCoverTeammatesEntry] = useState('No');
  const [coverBetAll, setCoverBetAll] = useState(false);
  const teamDisabled = teamSize === '1v1';

  const gainsAmount = entryAmount ? (entryAmount * 1.8).toFixed(2) : '0';
  const currentFavorite = favoriteMatches[currentFavoriteIndex];

  const handlePreviousFavorite = () => {
    setCurrentFavoriteIndex((prev) => (prev === 0 ? favoriteMatches.length - 1 : prev - 1));
  };

  const handleNextFavorite = () => {
    setCurrentFavoriteIndex((prev) => (prev === favoriteMatches.length - 1 ? 0 : prev + 1));
  };

  const handleDeleteFavorite = () => {
    console.log('Delete favorite:', currentFavorite?.id);
  };

  const handleCreateFromFavorite = () => {
    if (!currentFavorite) return;
    
    const payload: Record<string, any> = {
      visibility: 'Public',
      type: currentFavorite.gameMode,
      region: currentFavorite.region,
      teamSize: currentFavorite.teamSize,
      platform: currentFavorite.platform,
      entryFee: currentFavorite.entryAmount,
      firstTo: parseInt(currentFavorite.firstTo.split('+')[0]),
    };

    const matchId = `match-${Date.now()}`;
    sessionStorage.setItem(`match-${matchId}`, JSON.stringify(payload));

    onCreate(payload);
    onClose();
    router.push(`/winamatch/${matchId}`);
  };

  const handleCreate = () => {
    const payload: Record<string, any> = {
      visibility,
      type: gameMode,
      region: userRegion,
      teamSize,
      platform: userPlatform,
      entryFee: Number(entryAmount),
      firstTo,
    };

    if (visibility === 'Private' && password) {
      payload.password = password;
    }

    if (gameMode === 'Realistic') {
      payload.loadout = loadout;
      payload.team = teamSelection;
      payload.coverBetAll = coverBetAll;
    }

    if (teamSize !== '1v1') {
      payload.coverTeammatesEntry = coverTeammatesEntry === 'Yes';
    }

    const matchId = `match-${Date.now()}`;
    sessionStorage.setItem(`match-${matchId}`, JSON.stringify(payload));

    onCreate(payload);
    onClose();
    router.push(`/winamatch/${matchId}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex min-h-full items-center justify-center overflow-y-auto px-3 py-4"
          >
            <motion.div
              variants={dialogVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0a0f1d] dark:to-[#0d1221]"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  Create a match
                </h2>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="rounded-full p-2 text-gray-400 transition-colors hover:text-winalia-rose dark:text-white/60"
                    aria-label="Add to favorites"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="rounded-full p-2 text-gray-400 transition-colors hover:text-gray-900 dark:text-white/60 dark:hover:text-white"
                    aria-label="Close modal"
                  >
                    <X className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                    },
                  },
                }}
                className="space-y-4"
              >
                {/* Visibility Tabs */}
                <div className="flex rounded-xl border border-gray-200 bg-gray-50 p-1 dark:border-white/10 dark:bg-white/5">
                  {(['Public', 'Favorites', 'Private'] as const).map((type) => (
                    <motion.button
                      key={type}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setVisibility(type)}
                      className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ${
                        visibility === type
                          ? 'bg-white text-gray-900 shadow-md dark:bg-white dark:text-gray-900'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white/80'
                      }`}
                    >
                      {type}
                    </motion.button>
                  ))}
                </div>

                {/* Favorites View */}
                {visibility === 'Favorites' && favoriteMatches.length > 0 && currentFavorite && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {/* Navigation and Delete */}
                    <div className="flex items-center justify-end gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handlePreviousFavorite}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-lg transition-all hover:shadow-xl"
                        aria-label="Previous favorite"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleDeleteFavorite}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-lg transition-all hover:shadow-xl"
                        aria-label="Delete favorite"
                      >
                        <Trash2 className="h-5 w-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleNextFavorite}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-winalia-violet to-winalia-rose text-white shadow-lg transition-all hover:shadow-xl"
                        aria-label="Next favorite"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </motion.button>
                    </div>

                    {/* Favorite Match Card */}
                    <motion.div
                      key={currentFavorite.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5"
                    >
                      {/* Match Name */}
                      <div className="text-center">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{currentFavorite.name}</h3>
                      </div>

                      {/* Match Details Grid */}
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="mb-1 text-xs text-gray-500 dark:text-white/60">Region</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">{currentFavorite.region}</p>
                        </div>
                        <div>
                          <p className="mb-1 text-xs text-gray-500 dark:text-white/60">First to</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">{currentFavorite.firstTo}</p>
                        </div>
                        <div>
                          <p className="mb-1 text-xs text-gray-500 dark:text-white/60">Platform</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white">{currentFavorite.platform}</p>
                        </div>
                      </div>

                      {/* Entry and Prize */}
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <p className="mb-1 text-xs text-gray-500 dark:text-white/60">Entry</p>
                          <div className="flex items-center justify-center gap-1">
                            <span className="text-base font-bold text-gray-900 dark:text-white">
                              {currentFavorite.entryAmount.toFixed(2)}
                            </span>
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-500">
                              <DollarSign className="h-3 w-3 text-white" />
                            </div>
                          </div>
                        </div>
                        <div>
                          <p className="mb-1 text-xs text-gray-500 dark:text-white/60">Prize</p>
                          <div className="flex items-center justify-center gap-1">
                            <span className="text-base font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                              {currentFavorite.prize.toFixed(2)}
                            </span>
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-500">
                              <DollarSign className="h-3 w-3 text-white" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Create Match Button */}
                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCreateFromFavorite}
                      className="w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-3.5 text-base font-bold text-white shadow-lg shadow-winalia-violet/30 transition-all duration-300 hover:shadow-xl hover:shadow-winalia-rose/40"
                    >
                      Create Match
                    </motion.button>
                  </motion.div>
                )}

                {/* Password Field - Only show for Private */}
                {visibility === 'Private' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2"
                  >
                    <label className="text-sm font-semibold text-gray-900 dark:text-white">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter match password"
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/40"
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-900 dark:text-white/60 dark:hover:text-white"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Entry Amount - Only show for Public/Private */}
                {visibility !== 'Favorites' && (
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-gray-900 dark:text-white">Entry</label>
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        step={0.01}
                        value={entryAmount}
                        onChange={(e) => setEntryAmount(parseFloat(e.target.value) || 0)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-12 text-center text-2xl font-bold text-gray-900 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <CoinIcon size={22} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-1 text-sm">
                      <span className="font-medium text-gray-600 dark:text-white/60">Gains</span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                          {gainsAmount}
                        </span>
                        <CoinIcon size={18} />
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[0.5, 1, 2, 5].map((value) => (
                        <motion.button
                          key={value}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setEntryAmount(value)}
                          className={`flex items-center justify-center gap-1 rounded-xl border px-3 py-2 text-sm font-bold transition-all ${
                            entryAmount === value
                              ? 'border-winalia-violet/50 bg-winalia-violet/10 text-gray-900 dark:text-white'
                              : 'border-gray-300 bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:border-white/10 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white'
                          }`}
                        >
                          {value.toFixed(2)}
                          <CoinIcon size={16} />
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Game Mode - Only show for Public/Private */}
                {visibility !== 'Favorites' && (
                  <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-gray-900 dark:text-white">Game Mode</label>
                    <select
                      value={gameMode}
                      onChange={(e) => setGameMode(e.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.25rem',
                      }}
                    >
                      {matchStyles.slice(1).map((style) => (
                        <option key={style} value={style} className="bg-white dark:bg-[#0a0f1d]">
                          {style}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Loadout - Only show for Realistic mode */}
                {visibility !== 'Favorites' && gameMode === 'Realistic' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="space-y-2.5"
                  >
                    <label className="text-sm font-semibold text-gray-900 dark:text-white">Loadout</label>
                    <select
                      value={loadout}
                      onChange={(e) => setLoadout(e.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.25rem',
                      }}
                    >
                      {lootTypes.map((loot) => (
                        <option key={loot} value={loot} className="bg-white dark:bg-[#0a0f1d]">
                          {loot}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}

                {/* Team Size and Select Your Team - Only show for Public/Private */}
                {visibility !== 'Favorites' && (
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-900 dark:text-white">Team Size</label>
                      <select
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                        className="w-full cursor-pointer appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 1rem center',
                          backgroundSize: '1.25rem',
                        }}
                      >
                        {teamSizes.slice(1).map((size) => (
                          <option key={size} value={size} className="bg-white dark:bg-[#0a0f1d]">
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-900 dark:text-white">Select Your Team</label>
                      <select
                        value={teamSelection}
                        onChange={(e) => setTeamSelection(e.target.value)}
                        disabled={teamDisabled}
                        className={`w-full cursor-pointer appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white ${
                          teamDisabled ? 'cursor-not-allowed opacity-50' : ''
                        }`}
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 1rem center',
                          backgroundSize: '1.25rem',
                        }}
                      >
                        {teamOptions.map((team) => (
                          <option key={team} value={team} className="bg-white dark:bg-[#0a0f1d]">
                            {team}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* First To - Only show for Public/Private */}
                {visibility !== 'Favorites' && (
                  <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-gray-900 dark:text-white">First To</label>
                    <select
                      value={firstTo}
                      onChange={(e) => setFirstTo(parseInt(e.target.value, 10))}
                      className="w-full cursor-pointer appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.25rem',
                      }}
                    >
                      {firstToOptions.map((value) => (
                        <option key={value} value={value} className="bg-white dark:bg-[#0a0f1d]">
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Cover Teammates Entry - Only show for Public/Private and when not 1v1 */}
                {visibility !== 'Favorites' && teamSize !== '1v1' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="space-y-2.5"
                  >
                    <label className="text-sm font-semibold text-gray-900 dark:text-white">Cover Teammates Entry</label>
                    <select
                      value={coverTeammatesEntry}
                      onChange={(e) => setCoverTeammatesEntry(e.target.value)}
                      className="w-full cursor-pointer appearance-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 transition-all focus:border-winalia-violet/50 focus:outline-none focus:ring-2 focus:ring-winalia-violet/20 dark:border-white/10 dark:bg-white/5 dark:text-white"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        backgroundSize: '1.25rem',
                      }}
                    >
                      {coverTeammatesOptions.map((option) => (
                        <option key={option} value={option} className="bg-white dark:bg-[#0a0f1d]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}
              </motion.div>

              {/* Create Button - Only show for Public/Private */}
              {visibility !== 'Favorites' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="pt-5">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCreate}
                    className="w-full rounded-xl bg-gradient-to-r from-winalia-violet to-winalia-rose px-4 py-3.5 text-base font-bold text-white shadow-lg shadow-winalia-violet/30 transition-all duration-300 hover:shadow-xl hover:shadow-winalia-rose/40"
                  >
                    Create Match
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
