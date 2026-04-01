'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Users, Tag, Shield, Upload, Image as ImageIcon } from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

interface CreateTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CreateTeamModal({ isOpen, onClose }: CreateTeamModalProps) {
  const [teamName, setTeamName] = useState('');
  const [teamTag, setTeamTag] = useState('');
  const [teamDescription, setTeamDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle team creation
    console.log({ teamName, teamTag, teamDescription, isPublic });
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
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1629] to-[#0a0f1d] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-winalia-violet/20">
              <Users className="h-5 w-5 text-winalia-violet" />
            </div>
            <h2 className="text-lg font-bold text-white">Create Team</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Team Logo Upload */}
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">Team Logo</label>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-white/5 hover:border-winalia-violet/50 transition-colors cursor-pointer">
                <ImageIcon className="h-8 w-8 text-white/40" />
              </div>
              <div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/10 transition-colors"
                >
                  <Upload className="h-4 w-4" />
                  Upload Image
                </motion.button>
                <p className="mt-1 text-xs text-white/40">PNG, JPG up to 2MB</p>
              </div>
            </div>
          </div>

          {/* Team Name */}
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">Team Name</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter team name"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/30 focus:border-winalia-violet focus:outline-none transition-colors"
              required
            />
          </div>

          {/* Team Tag */}
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">Team Tag</label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={teamTag}
                onChange={(e) => setTeamTag(e.target.value.toUpperCase().slice(0, 4))}
                placeholder="TAG"
                maxLength={4}
                className="w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 py-2.5 text-white placeholder-white/30 focus:border-winalia-violet focus:outline-none transition-colors uppercase"
                required
              />
            </div>
            <p className="mt-1 text-xs text-white/40">2-4 characters</p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">Description (Optional)</label>
            <textarea
              value={teamDescription}
              onChange={(e) => setTeamDescription(e.target.value)}
              placeholder="Tell others about your team..."
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-white/30 focus:border-winalia-violet focus:outline-none transition-colors resize-none"
            />
          </div>

          {/* Privacy Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-winalia-violet" />
              <div>
                <p className="text-sm font-medium text-white">Public Team</p>
                <p className="text-xs text-white/50">Anyone can find and join</p>
              </div>
            </div>
            <motion.button
              type="button"
              onClick={() => setIsPublic(!isPublic)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                isPublic ? 'bg-winalia-violet' : 'bg-white/20'
              }`}
            >
              <motion.div
                animate={{ x: isPublic ? 20 : 2 }}
                className="absolute top-1 h-4 w-4 rounded-full bg-white shadow-md"
              />
            </motion.button>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Cancel
            </motion.button>
            <AnimatedGradientButton type="submit" className="flex-1" size="md">
              Create Team
            </AnimatedGradientButton>
          </div>
        </form>
      </motion.div>
    </>
  );
}
