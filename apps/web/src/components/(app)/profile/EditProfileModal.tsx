'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, User, Mail, MapPin, Calendar, Upload, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile?: {
    username: string;
    email: string;
    avatar: string;
    bio: string;
    location: string;
    joinedDate: string;
  };
}

export default function EditProfileModal({ isOpen, onClose, profile }: EditProfileModalProps) {
  const [username, setUsername] = useState(profile?.username || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [location, setLocation] = useState(profile?.location || '');

  if (!isOpen || !profile) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile updated:', { username, bio, location });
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
        className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-6 shadow-2xl dark:border-white/10 dark:from-[#0d1629] dark:to-[#0a0f1d]"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-winalia-violet/20">
              <User className="h-5 w-5 text-winalia-violet" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Edit Profile</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </motion.button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Upload */}
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl ring-2 ring-white/10">
              <Image src={profile.avatar} alt={profile.username} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
              >
                <Upload className="h-4 w-4" />
                Change Avatar
              </motion.button>
              <p className="mt-1 text-xs text-gray-500 dark:text-white/40">PNG, JPG up to 5MB</p>
            </div>
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-white/70 mb-2">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/40" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none transition-colors dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/30"
                required
              />
            </div>
          </div>

          {/* Email (Read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-white/70 mb-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/40" />
              <input
                type="email"
                value={profile.email}
                disabled
                className="w-full rounded-xl border border-gray-200 bg-gray-100 pl-10 pr-4 py-2.5 text-gray-500 cursor-not-allowed dark:border-white/10 dark:bg-white/5 dark:text-white/50"
              />
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-white/40">Email cannot be changed here. Visit settings.</p>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-white/70 mb-2">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell others about yourself..."
              rows={3}
              maxLength={200}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none transition-colors resize-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/30"
            />
            <p className="mt-1 text-xs text-gray-500 dark:text-white/40">{bio.length}/200 characters</p>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-white/70 mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/40" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
                className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none transition-colors dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/30"
              />
            </div>
          </div>

          {/* Member Since (Read-only) */}
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-100 p-3 dark:border-white/10 dark:bg-white/5">
            <Calendar className="h-4 w-4 text-gray-600 dark:text-white/60" />
            <span className="text-sm text-gray-600 dark:text-white/60">Member since {profile.joinedDate}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 bg-gray-100 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Cancel
            </motion.button>
            <AnimatedGradientButton type="submit" className="flex-1" size="md">
              Save Changes
            </AnimatedGradientButton>
          </div>
        </form>
      </motion.div>
    </>
  );
}
