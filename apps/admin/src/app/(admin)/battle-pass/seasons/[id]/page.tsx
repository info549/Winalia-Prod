'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Save } from 'lucide-react';
import { useSeasons } from '@/hooks/battlePass/useSeasons';
import { TierManager } from '@/components/battlePass/tiers/TierManager';
import { useToast } from '@/lib/toast';

export default function SeasonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const seasonId = params.id as string;
  const { seasons, isLoading } = useSeasons();
  const { addToast } = useToast();
  
  const season = seasons.find(s => s.id === seasonId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 bg-surface-alt animate-pulse rounded" />
        <div className="h-96 bg-surface-alt animate-pulse rounded-xl" />
      </div>
    );
  }

  if (!season) {
    return (
      <div className="rounded-xl border border-error-500/20 bg-error-500/10 p-8 text-center">
        <p className="text-error-600 dark:text-error-400 font-medium">Season not found</p>
        <button
          onClick={() => router.push('/battle-pass')}
          className="mt-4 px-4 py-2 rounded-lg bg-error-600 text-white hover:bg-error-700 transition-colors text-sm font-medium"
        >
          Back to Seasons
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/battle-pass')}
            className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-text-color-secondary" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-text-color">{season.name}</h1>
            <p className="text-sm text-text-color-secondary mt-1">
              Manage tiers and rewards for this season
            </p>
          </div>
        </div>
      </div>

      {/* Tier Manager */}
      <TierManager seasonId={seasonId} maxTier={season.maxTier} />
    </div>
  );
}