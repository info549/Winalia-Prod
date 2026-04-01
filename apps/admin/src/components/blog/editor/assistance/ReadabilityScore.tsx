"use client";

import React, { useMemo } from 'react';
import { TrendingUp, AlertCircle, CheckCircle2, Info } from 'lucide-react';

interface ReadabilityScoreProps {
  content: string;
}

export default function ReadabilityScore({ content }: ReadabilityScoreProps) {
  const analysis = useMemo(() => {
    const text = content.trim();
    if (!text) {
      return {
        fleschScore: 0,
        gradeLevel: 0,
        passiveVoice: 0,
        complexWords: 0,
        longSentences: 0,
        rating: 'No content',
        color: 'gray',
      };
    }

    // Count syllables (simplified)
    const countSyllables = (word: string): number => {
      word = word.toLowerCase();
      if (word.length <= 3) return 1;
      word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
      word = word.replace(/^y/, '');
      const matches = word.match(/[aeiouy]{1,2}/g);
      return matches ? matches.length : 1;
    };

    // Split into sentences
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const sentenceCount = sentences.length || 1;

    // Split into words
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length || 1;

    // Count syllables
    const totalSyllables = words.reduce((sum, word) => sum + countSyllables(word), 0);

    // Flesch Reading Ease Score
    // Formula: 206.835 - 1.015 * (words/sentences) - 84.6 * (syllables/words)
    const fleschScore = Math.max(
      0,
      Math.min(
        100,
        206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (totalSyllables / wordCount)
      )
    );

    // Flesch-Kincaid Grade Level
    // Formula: 0.39 * (words/sentences) + 11.8 * (syllables/words) - 15.59
    const gradeLevel = Math.max(
      0,
      0.39 * (wordCount / sentenceCount) + 11.8 * (totalSyllables / wordCount) - 15.59
    );

    // Passive voice detection (simplified)
    const passiveIndicators = /\b(was|were|been|being|is|are|am)\s+\w+ed\b/gi;
    const passiveMatches = text.match(passiveIndicators);
    const passiveVoice = passiveMatches ? passiveMatches.length : 0;

    // Complex words (3+ syllables)
    const complexWords = words.filter(w => countSyllables(w) >= 3).length;

    // Long sentences (25+ words)
    const longSentences = sentences.filter(s => s.split(/\s+/).length >= 25).length;

    // Determine rating
    let rating = '';
    let color = '';
    if (fleschScore >= 80) {
      rating = 'Very Easy';
      color = 'green';
    } else if (fleschScore >= 60) {
      rating = 'Easy';
      color = 'blue';
    } else if (fleschScore >= 50) {
      rating = 'Fairly Easy';
      color = 'cyan';
    } else if (fleschScore >= 30) {
      rating = 'Difficult';
      color = 'orange';
    } else {
      rating = 'Very Difficult';
      color = 'red';
    }

    return {
      fleschScore: Math.round(fleschScore),
      gradeLevel: Math.round(gradeLevel * 10) / 10,
      passiveVoice,
      complexWords,
      longSentences,
      rating,
      color,
    };
  }, [content]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success-600 dark:text-success-400';
    if (score >= 60) return 'text-blue-600 dark:text-blue-400';
    if (score >= 50) return 'text-cyan-600 dark:text-cyan-400';
    if (score >= 30) return 'text-warning-600 dark:text-warning-400';
    return 'text-error-600 dark:text-error-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-success-100 dark:bg-success-900/30';
    if (score >= 60) return 'bg-blue-100 dark:bg-blue-900/30';
    if (score >= 50) return 'bg-cyan-100 dark:bg-cyan-900/30';
    if (score >= 30) return 'bg-warning-100 dark:bg-warning-900/30';
    return 'bg-error-100 dark:bg-error-900/30';
  };

  const issues = [
    {
      label: 'Passive Voice',
      count: analysis.passiveVoice,
      threshold: 5,
      message: 'instances detected',
    },
    {
      label: 'Complex Words',
      count: analysis.complexWords,
      threshold: 20,
      message: 'words with 3+ syllables',
    },
    {
      label: 'Long Sentences',
      count: analysis.longSentences,
      threshold: 3,
      message: 'sentences with 25+ words',
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Readability Analysis
        </h3>
        <TrendingUp className="w-5 h-5 text-gray-400" />
      </div>

      {/* Flesch Reading Ease Score */}
      <div className={`rounded-xl ${getScoreBg(analysis.fleschScore)} p-6 mb-6`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              Flesch Reading Ease
            </p>
            <p className={`text-4xl font-bold ${getScoreColor(analysis.fleschScore)}`}>
              {analysis.fleschScore}
            </p>
          </div>
          <div className="text-right">
            <p className={`text-lg font-semibold ${getScoreColor(analysis.fleschScore)}`}>
              {analysis.rating}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Grade {analysis.gradeLevel}
            </p>
          </div>
        </div>

        {/* Score Scale */}
        <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className={`absolute left-0 top-0 h-full transition-all duration-500 ${
              analysis.fleschScore >= 80
                ? 'bg-success-500'
                : analysis.fleschScore >= 60
                ? 'bg-blue-500'
                : analysis.fleschScore >= 50
                ? 'bg-cyan-500'
                : analysis.fleschScore >= 30
                ? 'bg-warning-500'
                : 'bg-error-500'
            }`}
            style={{ width: `${analysis.fleschScore}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
          <span>0 (Very Difficult)</span>
          <span>100 (Very Easy)</span>
        </div>
      </div>

      {/* Reading Level Guide */}
      <div className="mb-6 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
              What does this mean?
            </p>
            <div className="space-y-1 text-xs text-blue-800 dark:text-blue-200">
              <p>• 90-100: Very easy (5th grade)</p>
              <p>• 80-89: Easy (6th grade)</p>
              <p>• 70-79: Fairly easy (7th grade)</p>
              <p>• 60-69: Standard (8th-9th grade)</p>
              <p>• 50-59: Fairly difficult (10th-12th grade)</p>
              <p>• 30-49: Difficult (College)</p>
              <p>• 0-29: Very difficult (College graduate)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Issues & Warnings */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
          Content Issues
        </h4>
        {issues.map((issue) => {
          const hasIssue = issue.count > issue.threshold;
          return (
            <div
              key={issue.label}
              className={`flex items-center justify-between p-3 rounded-lg ${
                hasIssue
                  ? 'bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800'
                  : 'bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800'
              }`}
            >
              <div className="flex items-center gap-3">
                {hasIssue ? (
                  <AlertCircle className="w-5 h-5 text-warning-600 dark:text-warning-400" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-success-600 dark:text-success-400" />
                )}
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {issue.label}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {issue.count} {issue.message}
                  </p>
                </div>
              </div>
              {hasIssue && (
                <span className="text-xs font-medium text-warning-700 dark:text-warning-300">
                  Review
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Recommendations */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
          Recommendations
        </h4>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          {analysis.fleschScore < 60 && (
            <li className="flex items-start gap-2">
              <span className="text-brand-600 dark:text-brand-400">•</span>
              <span>Use shorter sentences to improve readability</span>
            </li>
          )}
          {analysis.passiveVoice > 5 && (
            <li className="flex items-start gap-2">
              <span className="text-brand-600 dark:text-brand-400">•</span>
              <span>Reduce passive voice for more engaging content</span>
            </li>
          )}
          {analysis.complexWords > 20 && (
            <li className="flex items-start gap-2">
              <span className="text-brand-600 dark:text-brand-400">•</span>
              <span>Simplify complex words where possible</span>
            </li>
          )}
          {analysis.longSentences > 3 && (
            <li className="flex items-start gap-2">
              <span className="text-brand-600 dark:text-brand-400">•</span>
              <span>Break up long sentences for better flow</span>
            </li>
          )}
          {analysis.fleschScore >= 60 &&
            analysis.passiveVoice <= 5 &&
            analysis.complexWords <= 20 &&
            analysis.longSentences <= 3 && (
              <li className="flex items-start gap-2 text-success-600 dark:text-success-400">
                <CheckCircle2 className="w-4 h-4 mt-0.5" />
                <span>Your content has good readability!</span>
              </li>
            )}
        </ul>
      </div>
    </div>
  );
}
