'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

type AvatarModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (avatarUrl: string) => void;
  currentAvatar: string;
  avatarOptions: string[];
};

export default function AvatarModal({
  isOpen,
  onClose,
  onConfirm,
  currentAvatar,
  avatarOptions,
}: AvatarModalProps) {
  const [selectedAvatarPreview, setSelectedAvatarPreview] = React.useState<string | null>(null);

  const handleClose = () => {
    onClose();
    setSelectedAvatarPreview(null);
  };

  const handleConfirm = () => {
    if (selectedAvatarPreview) {
      onConfirm(selectedAvatarPreview);
      toast.success('Avatar updated successfully!');
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Choose avatar"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md dark:bg-black/60"
      onClick={handleClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', duration: 0.3 }}
        className="w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-br dark:from-[#131b36] dark:to-[#0a0f1d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">Choose Your Avatar</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-white/60">
              Select from your unlocked avatars to personalize your profile.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-gray-200 p-2 text-gray-600 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10"
            onClick={handleClose}
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        </div>

        <div className="mb-6 max-h-[55vh] overflow-y-auto rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-white/5 dark:bg-white/5">
          <div className="grid gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {avatarOptions.map((file) => {
              const src = `/Avatars/${file}`;
              const isSelected = selectedAvatarPreview === src;
              const isCurrent = currentAvatar === src;
              return (
                <motion.button
                  key={file}
                  type="button"
                  whileHover={{ y: -6, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedAvatarPreview(src)}
                  className={`group relative rounded-2xl border-2 p-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-winalia-violet shadow-lg shadow-winalia-violet/40 dark:shadow-winalia-violet/30'
                      : isCurrent
                      ? 'border-winalia-rose/50 shadow-md shadow-winalia-rose/20'
                      : 'border-gray-200 hover:border-gray-300 dark:border-white/10 dark:hover:border-white/20'
                  }`}
                >
                  <div className="relative w-full overflow-hidden rounded-xl bg-white pt-[100%] dark:bg-black/30">
                    <Image
                      src={src}
                      alt={`Avatar ${file}`}
                      fill
                      sizes="120px"
                      className="object-contain p-2 transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose text-xs font-bold text-white shadow-lg ring-2 ring-white dark:ring-white/60"
                    >
                      ✓
                    </motion.div>
                  )}
                  {isCurrent && !isSelected && (
                    <div className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-winalia-rose text-[10px] font-bold text-white shadow-md">
                      ●
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-gray-600 dark:text-white/60">
            {selectedAvatarPreview ? (
              <span className="font-medium text-gray-900 dark:text-white">Avatar selected - click confirm to apply</span>
            ) : (
              <span>Select an avatar from the grid above</span>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-xl bg-gray-200 px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-300 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 sm:w-auto"
              onClick={handleClose}
            >
              Cancel
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: selectedAvatarPreview ? 1.02 : 1 }}
              whileTap={{ scale: selectedAvatarPreview ? 0.98 : 1 }}
              disabled={!selectedAvatarPreview}
              className={`w-full rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all sm:w-auto ${
                selectedAvatarPreview
                  ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose hover:shadow-lg'
                  : 'cursor-not-allowed bg-gray-400 opacity-50 dark:bg-gray-600'
              }`}
              onClick={handleConfirm}
            >
              Confirm Selection
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
