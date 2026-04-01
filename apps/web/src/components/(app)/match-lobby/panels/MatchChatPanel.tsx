'use client';

import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Headphones } from 'lucide-react';
import { EmojiPicker } from '@/components/(app)/shared/EmojiPicker';
import { MatchEvent } from '../types';
import { getMapRulesByGameMode } from '../data/rules';

export interface MatchChatPanelProps {
  matchEvents: MatchEvent[];
  currentPlayerName: string;
  onSendMessage: (message: string) => void;
  gameMode?: string;
  onRulesClick?: () => void;
  onDiscordClick?: () => void;
  className?: string;
  maskJoinNames?: boolean;
}

// Helper to get username color based on name
const getUsernameColor = (username: string): string => {
  const colors = [
    'text-blue-400',
    'text-purple-400',
    'text-pink-400',
    'text-cyan-400',
    'text-yellow-400',
    'text-green-400',
    'text-orange-400',
    'text-red-400',
  ];
  const hash = username.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
};

// Format timestamp for display
const formatEventTime = (date: Date): string => {
  return new Date(date).toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });
};

function MatchChatPanel({
  matchEvents,
  currentPlayerName,
  onSendMessage,
  gameMode = 'Realistic',
  onRulesClick,
  onDiscordClick,
  className = '',
  maskJoinNames = false
}: MatchChatPanelProps) {
  const [chatMessage, setChatMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  // Get the rule name based on game mode
  const mapRule = getMapRulesByGameMode(gameMode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatMessage.trim()) {
      onSendMessage(chatMessage.trim());
      setChatMessage('');
    }
  };

  return (
    <div className={`overflow-hidden rounded-xl border border-gray-300 dark:border-white/10 bg-gradient-to-b from-gray-50 to-white dark:from-[#0d1629] dark:to-[#0a0f1d] shadow-lg ${className}`}>
      {/* Rules & Support Buttons */}
      <div className="px-3 py-3 border-b border-gray-300 dark:border-white/5">
        <div className="flex gap-2">
          {/* Rules Button */}
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRulesClick}
            className="group relative flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-b from-gray-100 to-gray-50 dark:from-white/[0.06] dark:to-white/[0.02] border border-gray-300 dark:border-white/10 hover:border-winalia-violet/40 transition-all duration-200 overflow-hidden"
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-winalia-violet/0 via-winalia-violet/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            
            {/* Icon */}
            <div className="relative flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-winalia-violet/15 to-transparent">
              <BookOpen className="h-3 w-3 text-winalia-violet" />
            </div>

            {/* Text */}
            <span className="relative text-xs font-semibold text-gray-900 dark:text-white">
              Rules
            </span>
          </motion.button>

          {/* Support Team Button */}
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onDiscordClick}
            className="group relative flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-b from-gray-100 to-gray-50 dark:from-white/[0.06] dark:to-white/[0.02] border border-gray-300 dark:border-white/10 hover:border-winalia-rose/40 transition-all duration-200 overflow-hidden"
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-winalia-rose/0 via-winalia-rose/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            
            {/* Icon */}
            <div className="relative flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-winalia-rose/15 to-transparent">
              <Headphones className="h-3 w-3 text-winalia-rose" />
            </div>

            {/* Text */}
            <span className="relative text-xs font-semibold text-gray-900 dark:text-white">
              Support
            </span>
          </motion.button>
        </div>
      </div>

      {/* Events List */}
      <div 
        className="h-[180px] overflow-y-auto p-3 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
        role="log"
        aria-label="Match events and chat messages"
        aria-live="polite"
        aria-atomic="false"
      >
        {matchEvents.map((event) => {
          return (
            <div key={event.id} className="text-xs text-gray-600 dark:text-white/70">
              <span className="text-gray-600 dark:text-white/40">{formatEventTime(event.timestamp)}</span>
              {event.type === 'match_created' && (
                <span className="text-gray-600 dark:text-white/60"> Match created</span>
              )}
              {event.type === 'player_joined' && (
                <>
                  {' '}
                  {maskJoinNames ? (
                    <span className="text-gray-600 dark:text-white/60">A player joined the match</span>
                  ) : (
                    <>
                      <span className={`font-bold ${getUsernameColor(event.username!)}`}>{event.username}</span> joined the match
                    </>
                  )}
                </>
              )}
              {event.type === 'player_ready' && (
                <>
                  {' '}<span className={`font-bold ${getUsernameColor(event.username!)}`}>{event.username}</span> is ready
                </>
              )}
              {event.type === 'match_started' && (
                <span className="font-bold text-green-400"> Match started!</span>
              )}
              {event.type === 'player_message' && (
                <>
                  {' '}<span className={`font-bold ${getUsernameColor(event.username!)}`}>{event.username}</span> : <span className="text-gray-900 dark:text-white">{event.message}</span>
                </>
              )}
              {event.type === 'victory_declared' && (
                <>
                  <span className="font-bold text-gray-900 dark:text-white">{event.username}</span> declared victory
                </>
              )}
              {event.type === 'defeat_declared' && (
                <>
                  <span className="font-bold text-gray-900 dark:text-white">{event.username}</span> declared defeat
                </>
              )}
              {event.type === 'victory_under_review' && (
                <span className="font-bold text-amber-400"> ⚠️ {event.username || 'Player'} declared victory. The result is under review for up to 15 minutes.</span>
              )}
              {event.type === 'opponent_declared_victory' && (
                <span className="font-bold text-orange-400"> ⚠️ {event.username || 'Opponent'} declared victory. Please confirm or dispute the result.</span>
              )}
              {event.type === 'match_disputed' && (
                <span className="font-bold text-red-400"> ⚠️ Match result disputed - both players declared victory. An admin will review the evidence.</span>
              )}
              {event.type === 'match_completed' && (
                <span className="font-bold text-green-400"> ✅ Match completed - Victory!</span>
              )}
              {event.type === 'match_completed_defeat' && (
                <span className="font-bold text-red-400"> Match completed - Defeat</span>
              )}
              {event.type === 'cancel_vote' && (
                <>
                  <span className="font-bold text-orange-400">{event.username}</span> <span className="text-orange-400">wants to cancel the match. All players must agree within 2 minutes or the request expires.</span>
                </>
              )}
              {event.type === 'cancel_agreed' && (
                <>
                  <span className="font-bold text-orange-400">{event.username}</span> <span className="text-orange-400">agreed to cancel. Waiting for all players to agree.</span>
                </>
              )}
              {event.type === 'match_cancelled' && (
                <span className="font-bold text-orange-400">All players agreed, the match is cancelled.</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Chat Input */}
      <div className="p-3 border-t border-gray-300 dark:border-white/5">
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5" aria-label="Chat message form">
          <label htmlFor="chat-message-input" className="sr-only">
            Type a message
          </label>
          <input
            id="chat-message-input"
            type="text"
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            placeholder="Send a message"
            aria-label="Chat message input"
            className="flex-1 rounded-lg bg-white dark:bg-[#1a1a24] border border-gray-300 dark:border-white/10 px-2.5 py-1.5 text-xs text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 focus:ring-offset-1 focus:ring-offset-white dark:focus:ring-offset-[#0a0f1d]"
          />
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="flex-shrink-0 rounded-lg bg-gray-100 dark:bg-[#1a1a24] border border-gray-300 dark:border-white/10 p-1.5 hover:bg-gray-200 dark:hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-winalia-violet/50 focus:ring-offset-1 focus:ring-offset-white dark:focus:ring-offset-[#0a0f1d] transition-colors"
              aria-label="Open emoji picker"
              aria-expanded={showEmojiPicker}
            >
              <span className="text-sm" aria-hidden="true">😊</span>
            </button>
            
            {/* Emoji Picker */}
            {showEmojiPicker && (
              <EmojiPicker
                onEmojiSelect={(emoji) => setChatMessage(prev => prev + emoji)}
                onClose={() => setShowEmojiPicker(false)}
              />
            )}
          </div>
          <button 
            type="submit"
            disabled={!chatMessage.trim()}
            className="flex-shrink-0 rounded-lg bg-[#00bcd4] hover:bg-[#00acc1] focus:outline-none focus:ring-2 focus:ring-[#00bcd4]/50 focus:ring-offset-1 focus:ring-offset-white dark:focus:ring-offset-[#0a0f1d] p-1.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white" aria-hidden="true">
              <path d="m22 2-7 20-4-9-9-4Z"/>
              <path d="M22 2 11 13"/>
            </svg>

          </button>
        </form>
      </div>
    </div>
  );
}

export default memo(MatchChatPanel);
