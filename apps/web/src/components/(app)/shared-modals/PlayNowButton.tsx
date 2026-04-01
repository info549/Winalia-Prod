'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import PlayNowModal from '@/components/(app)/shared-modals/PlayNowModal';

export default function PlayNowButton() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setShowModal(true)}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-winalia-violet to-winalia-rose px-7 py-3 text-sm font-bold text-white shadow-lg shadow-winalia-violet/50 transition-all duration-200 hover:shadow-xl hover:shadow-winalia-rose/50"
      >
        Play Now
      </motion.button>

      <PlayNowModal
        open={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}
