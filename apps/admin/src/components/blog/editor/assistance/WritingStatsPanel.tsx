"use client";

import React, { useMemo } from 'react';
import { FileText, Clock, Hash, AlignLeft, BarChart3, Target } from 'lucide-react';

interface WritingStatsPanelProps {
  content: string;
  wordGoal?: number;
}

export default function WritingStatsPanel({ content, wordGoal }: WritingStatsPanelProps) {
  const stats = useMemo(() => {
    const text = content.trim();
    
    // Word count
    const words = text ? text.split(/\s+/).filter(word => word.length > 0) : [];
    const wordCount = words.length;
    
    // Character count (with and without spaces)
    const charCount = text.length;
    const charCountNoSpaces = text.replace(/\s/g, '').length;
    
    // Paragraph count
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);
    const paragraphCount = paragraphs.length;
    
    // Sentence count (approximate)
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const sentenceCount = sentences.length;
    
    // Average sentence length
    const avgSentenceLength = sentenceCount > 0 ? Math.round(wordCount / sentenceCount) : 0;
    
    // Reading time (assuming 200 words per minute)
    const readingTimeMinutes = Math.ceil(wordCount / 200);
    
    // Speaking time (assuming 130 words per minute)
    const speakingTimeMinutes = Math.ceil(wordCount / 130);

    return {
      wordCount,
      charCount,
      charCountNoSpaces,
      paragraphCount,
      sentenceCount,
      avgSentenceLength,
      readingTimeMinutes,
      speakingTimeMinutes,
    };
  }, [content]);

  const wordProgress = wordGoal ? Math.min((stats.wordCount / wordGoal) * 100, 100) : 0;

  const statItems = [
    {
      icon: FileText,
      label: 'Words',
      value: stats.wordCount.toLocaleString(),
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      icon: Hash,
      label: 'Characters',
      value: stats.charCount.toLocaleString(),
      subtitle: `${stats.charCountNoSpaces.toLocaleString()} without spaces`,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    },
    {
      icon: AlignLeft,
      label: 'Paragraphs',
      value: stats.paragraphCount.toLocaleString(),
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      icon: BarChart3,
      label: 'Sentences',
      value: stats.sentenceCount.toLocaleString(),
      subtitle: `~${stats.avgSentenceLength} words avg`,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    },
    {
      icon: Clock,
      label: 'Reading Time',
      value: `${stats.readingTimeMinutes} min`,
      subtitle: `${stats.speakingTimeMinutes} min speaking`,
      color: 'text-pink-600 dark:text-pink-400',
      bgColor: 'bg-pink-100 dark:bg-pink-900/30',
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Writing Statistics
        </h3>
        {wordGoal && (
          <div className="flex items-center gap-2 text-sm">
            <Target className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-400">
              Goal: {wordGoal.toLocaleString()} words
            </span>
          </div>
        )}
      </div>

      {/* Word Goal Progress */}
      {wordGoal && (
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-brand-50 to-purple-50 dark:from-brand-900/20 dark:to-purple-900/20 border border-brand-200 dark:border-brand-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Progress to Goal
            </span>
            <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">
              {stats.wordCount.toLocaleString()} / {wordGoal.toLocaleString()}
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-brand-600 rounded-full transition-all duration-500"
              style={{ width: `${wordProgress}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-600 dark:text-gray-400">
              {wordProgress >= 100 ? '🎉 Goal reached!' : `${Math.round(wordProgress)}% complete`}
            </span>
            {wordProgress < 100 && (
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {(wordGoal - stats.wordCount).toLocaleString()} words to go
              </span>
            )}
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statItems.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 p-4 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center flex-shrink-0`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {stat.label}
                </p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                {stat.subtitle && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {stat.subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Insights */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
          Quick Insights
        </h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Content Length</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {stats.wordCount < 300 ? 'Short' : stats.wordCount < 1000 ? 'Medium' : 'Long'}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Sentence Complexity</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {stats.avgSentenceLength < 15 ? 'Simple' : stats.avgSentenceLength < 25 ? 'Moderate' : 'Complex'}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Recommended for</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {stats.readingTimeMinutes < 3 ? 'Quick read' : stats.readingTimeMinutes < 10 ? 'Standard article' : 'In-depth piece'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
