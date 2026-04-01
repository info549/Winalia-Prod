'use client';

import { motion } from "framer-motion";
import { Clock, Trophy, Users } from "lucide-react";
import AnimatedGradientButton from "@/components/shared/AnimatedGradientButton";
import { sectionVariants, columnVariants, sectionViewport } from "@/components/shared/AnimationConfig";

const matchHighlights = {
  title: "Victory Royale Challenge",
  game: "Fortnite • Solo",
  entryFee: "500",
  prizePool: "5,000",
  players: "6/10",
  duration: "45m",
  status: "Live",
  availability: "Open",
};

const secondaryMatch = {
  title: "Team Deathmatch Pro",
  game: "Fortnite • 2v2",
  entryFee: "1,000",
  prizePool: "10,000",
  players: "4/4",
  startsIn: "15m",
};

export function WinaMatchSection() {
  return (
    <section>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="winamatch__inner"
      >
        <motion.div
          variants={columnVariants}
          custom={{ delay: 0 }}
          className="winamatch__content"
        >
          <h2 className="winamatch__headline">Turn your matches into money with WinaMatch</h2>
          <p className="winamatch__copy">
            Create your match, set the stakes, and get paid instantly when you win.
          </p>
          <div className="winamatch__cta">
            <AnimatedGradientButton href="/matches/create">
              Create Match
            </AnimatedGradientButton>
          </div>
        </motion.div>

        <motion.div
          variants={columnVariants}
          custom={{ delay: 0.1 }}
          className="winamatch__visual"
        >
          <div className="relative w-full h-[460px] lg:h-[600px]" style={{ opacity: 1 }}>
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[4.75rem] right-0 w-[85%] max-w-[480px] bg-gradient-to-br from-white via-purple-50/60 to-rose-50/60 backdrop-blur-xl rounded-[40px] p-8 border border-white/70 shadow-2xl cursor-pointer"
              style={{ transformStyle: "preserve-3d", opacity: 1 }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-xs text-purple-400 font-semibold mb-1 uppercase tracking-wide">{secondaryMatch.game}</div>
                  <h3 className="text-xl text-slate-900 font-bold">{secondaryMatch.title}</h3>
                </div>
                <div className="px-3 py-1 bg-white/80 rounded-full border border-purple-200/70" style={{ boxShadow: 'rgba(147, 51, 234, 0.137) 0px 0px 0px 1.8142px' }}>
                  <span className="text-xs text-purple-600 font-semibold">{matchHighlights.availability}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white rounded-2xl p-4 border border-purple-100/80">
                  <span className="mb-1 block text-xs text-slate-500">Entry Fee</span>
                  <div className="text-lg text-slate-900 font-bold">{secondaryMatch.entryFee}</div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-purple-100/80" style={{ borderColor: 'rgba(126, 34, 206, 0.2)', transform: 'none' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <span className="text-xs text-slate-500">Prize Pool</span>
                  </div>
                  <div className="text-lg text-slate-900 font-bold">{secondaryMatch.prizePool}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl p-4 border border-purple-100/80">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-purple-400" />
                    <span className="text-xs text-slate-500">Players</span>
                  </div>
                  <div className="text-lg text-slate-900 font-bold">{secondaryMatch.players}</div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-purple-100/80" style={{ borderColor: 'rgba(126, 34, 206, 0.2)', transform: 'none' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span className="text-xs text-slate-500">Starts In</span>
                  </div>
                  <div className="text-lg text-slate-900 font-bold">{secondaryMatch.startsIn}</div>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0.9, scale: 1.02 }}
                animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.05, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-white via-purple-100/15 to-pink-100/15 rounded-[40px] blur-2xl -z-10"
              />
            </motion.div>
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: [-10, 8, -10] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[2.25rem] left-0 w-[85%] max-w-[480px] bg-gradient-to-br from-white via-purple-50 to-pink-50 backdrop-blur-xl rounded-[40px] p-8 border border-white shadow-2xl cursor-pointer z-10"
              style={{ transformStyle: "preserve-3d", opacity: 1 }}
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-xs text-purple-500 font-semibold mb-1 uppercase tracking-wide">{matchHighlights.game}</div>
                  <h3 className="text-xl text-slate-900 font-bold">{matchHighlights.title}</h3>
                </div>
                <div className="px-3 py-1 bg-emerald-100 rounded-full border border-emerald-200/70" style={{ boxShadow: 'rgba(34, 197, 94, 0.137) 0px 0px 0px 1.8142px' }}>
                  <span className="text-xs text-emerald-700 font-semibold">{matchHighlights.status}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white rounded-2xl p-4 border border-purple-100">
                  <span className="mb-1 block text-xs text-slate-500">Entry Fee</span>
                  <div className="text-lg text-slate-900 font-bold">{matchHighlights.entryFee}</div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-purple-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <span className="text-xs text-slate-500">Prize Pool</span>
                  </div>
                  <div className="text-lg text-slate-900 font-bold">{matchHighlights.prizePool}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl p-4 border border-purple-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-purple-400" />
                    <span className="text-xs text-slate-500">Players</span>
                  </div>
                  <div className="text-lg text-slate-900 font-bold">{matchHighlights.players}</div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-purple-100" style={{ borderColor: 'rgba(147, 51, 234, 0.3)', transform: 'none' }}>
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span className="text-xs text-slate-500">Duration</span>
                  </div>
                  <div className="text-lg text-slate-900 font-bold">{matchHighlights.duration}</div>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0.9, scale: 1.05 }}
                animate={{ opacity: [0.85, 1, 0.85], scale: [1.05, 1.1, 1.05] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-br from-white via-purple-100/18 to-pink-100/18 rounded-[40px] blur-2xl -z-10"
                style={{ scale: 1.07995 }}
              />
              <motion.div
                initial={{ y: -20, opacity: 0.9, rotate: 10 }}
                animate={{ y: [-26, -18, -26], opacity: [0.8, 1, 0.8], scale: [1, 1.06, 1] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-purple-200/70 to-pink-200/70 rounded-[28px] shadow-2xl -z-10"
                style={{ boxShadow: "rgba(147, 51, 234, 0.6) 0px 25px 70px -10px" }}
              />
              <motion.div
                initial={{ y: 16, opacity: 0.95, rotate: -8 }}
                animate={{ y: [20, 10, 20], opacity: [0.9, 1, 0.9], scale: [1, 1.05, 1] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-purple-200/75 to-purple-300/75 rounded-[22px] shadow-xl -z-10"
                style={{ boxShadow: "rgba(147, 51, 234, 0.7) 0px 20px 50px -10px" }}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

