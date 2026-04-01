'use client';

import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Gamepad2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { generalRules, mapRules, getMapRulesByGameMode, getMapCodeForMode, MapRule } from '../data/rules';

export interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameMode: string;
  teamSize?: string;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0, 
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } 
  },
  exit: { 
    opacity: 0, 
    scale: 0.95, 
    y: 10, 
    transition: { duration: 0.15 } 
  },
};

function RulesModal({ isOpen, onClose, gameMode, teamSize }: RulesModalProps) {
  const [activeTab, setActiveTab] = useState<'map' | 'general'>('map');
  const [copied, setCopied] = useState(false);
  
  const mapRule = getMapRulesByGameMode(gameMode);
  const mapCode = getMapCodeForMode(gameMode, teamSize);
  const mapName = mapRule ? `Winalia ${teamSize || '1v1'} ${mapRule.name}` : `Winalia ${gameMode}`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(mapCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Get display rules based on game mode
  const displayMapRules = mapRule?.rules || [
    'Follow all standard match rules.',
    'Be respectful to opponents.',
    'Report any issues to staff.',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            variants={modalVariants}
            className="relative w-full max-w-lg rounded-2xl border border-gray-300 dark:border-white/10 bg-gradient-to-b from-white to-gray-50 dark:from-[#1a1424] dark:to-[#0d0b1a] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-300 dark:border-white/10 bg-white/80 dark:bg-transparent">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-winalia-violet/20">
                  <Gamepad2 className="h-5 w-5 text-winalia-violet" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Match Rules</h2>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-600 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-gray-900 dark:hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Map Code Section */}
            <div className="p-5 border-b border-gray-300 dark:border-white/10 bg-white/80 dark:bg-transparent">
              <p className="text-xs font-medium text-gray-600 dark:text-white/50 uppercase tracking-wider text-center mb-3">
                Map Code
              </p>
              <button
                onClick={handleCopyCode}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-winalia-rose to-winalia-violet p-4 transition-all hover:opacity-90"
              >
                <span className="text-xl font-bold text-white tracking-wider">
                  {mapCode}
                </span>
                {copied ? (
                  <Check className="h-5 w-5 text-white" />
                ) : (
                  <Copy className="h-5 w-5 text-white/80" />
                )}
              </button>
              <p className="text-sm text-gray-600 dark:text-white/60 text-center mt-2 italic">
                {mapName}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex items-center justify-between px-5 pt-4 bg-white/80 dark:bg-transparent">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('map')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === 'map'
                      ? 'bg-winalia-violet text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                >
                  Map Rules
                </button>
                <button
                  onClick={() => setActiveTab('general')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === 'general'
                      ? 'bg-winalia-violet text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white'
                  }`}
                >
                  General Rules
                </button>
              </div>
              <Link
                href="/rules"
                className="text-sm font-medium text-winalia-violet hover:text-winalia-rose transition-colors flex items-center gap-1"
              >
                View all Rules
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Rules Content */}
            <div className="p-5 max-h-[300px] overflow-y-auto">
              <AnimatePresence mode="wait">
                {activeTab === 'map' ? (
                  <motion.ul
                    key="map"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    {displayMapRules.map((rule, index) => (
                      <li key={index} className="flex gap-3 text-sm text-gray-600 dark:text-white/80">
                        <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-winalia-violet" />
                        <span className="leading-relaxed">{rule}</span>
                      </li>
                    ))}
                  </motion.ul>
                ) : (
                  <motion.ul
                    key="general"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    {generalRules[1].rules.map((rule, index) => (
                      <li key={index} className="flex gap-3 text-sm text-gray-600 dark:text-white/80">
                        <span className="flex-shrink-0 mt-1.5 h-1.5 w-1.5 rounded-full bg-winalia-violet" />
                        <span className="leading-relaxed">{rule}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-gray-300 dark:border-white/10">
              <button
                onClick={onClose}
                className="w-full px-5 py-3 rounded-xl font-semibold text-sm bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10 transition-all"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default memo(RulesModal);
