'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Users, Search, Shield, Crown, Trophy } from 'lucide-react';
import Image from 'next/image';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

interface JoinTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  team?: {
    id: number;
    name: string;
    tag: string;
    logo: string;
    members: number;
    rank: number;
    wins: number;
    isRecruiting: boolean;
  };
}

export default function JoinTeamModal({ isOpen, onClose, team }: JoinTeamModalProps) {
  const [message, setMessage] = useState('');

  if (!isOpen || !team) return null;

  const handleJoin = () => {
    console.log('Joining team:', team.id, 'Message:', message);
    onClose();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1629] to-[#0a0f1d] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Join Team</h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </div>

        {/* Team Info */}
        <div className="mb-6 rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-xl ring-2 ring-winalia-violet/30">
              <Image src={team.logo} alt={team.name} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white">{team.name}</h3>
                <span className="rounded-full bg-winalia-violet/20 px-2 py-0.5 text-xs font-medium text-winalia-violet">
                  [{team.tag}]
                </span>
              </div>
              <div className="mt-1 flex items-center gap-3 text-xs text-white/60">
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {team.members} members
                </span>
                <span className="flex items-center gap-1">
                  <Trophy className="h-3 w-3" />
                  Rank #{team.rank}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-white/5 p-2 text-center">
              <p className="text-xs text-white/50">Wins</p>
              <p className="text-sm font-bold text-white">{team.wins}</p>
            </div>
            <div className="rounded-lg bg-white/5 p-2 text-center">
              <p className="text-xs text-white/50">Status</p>
              <p className="text-sm font-bold text-emerald-400">
                {team.isRecruiting ? 'Recruiting' : 'Closed'}
              </p>
            </div>
          </div>
        </div>

        {/* Join Message */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-white/70 mb-2">
            Introduction Message (Optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell the team why you want to join..."
            rows={4}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/30 focus:border-winalia-violet focus:outline-none transition-colors resize-none"
          />
        </div>

        {/* Info Box */}
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
          <Shield className="h-5 w-5 flex-shrink-0 text-blue-400" />
          <div>
            <p className="text-sm font-medium text-white">Join Request</p>
            <p className="mt-1 text-xs text-white/60">
              Your request will be reviewed by the team captain. You'll be notified once they respond.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="flex-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Cancel
          </motion.button>
          <AnimatedGradientButton onClick={handleJoin} className="flex-1" size="md">
            Send Request
          </AnimatedGradientButton>
        </div>
      </motion.div>
    </>
  );
}
