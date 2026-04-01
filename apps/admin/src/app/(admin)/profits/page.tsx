"use client";

import React, { useState, useMemo } from "react";
import { ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { generateMonthOptions } from "@/lib/finance/profitCalculations";
import { useProfitsData } from "@/hooks/data";
import {
  ProfitFilters,
  EnhancedProfitSummaryCards,
  ProfitTabs,
  type ProfitTab,
} from "@/components/profits";

export default function ProfitsPage() {
  const [activeTab, setActiveTab] = useState<ProfitTab>('overview');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');

  const monthOptions = useMemo(() => generateMonthOptions(), []);

  // Data
  const {
    stats: filteredSummary,
    filteredMatchProfits,
    filteredShopProfits,
    filteredPremiumProfits,
    filteredTipProfits,
    filteredTransactionProfits,
    loading,
    error,
    refetch,
  } = useProfitsData({ selectedMonth });

  return (
    <div className="space-y-8 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            <span className="gradient-text">Profits</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Track revenue from all platform activities.
          </p>
        </div>
        <ProfitFilters
          selectedMonth={selectedMonth}
          monthOptions={monthOptions}
          onMonthChange={setSelectedMonth}
        />
      </div>

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}

      {loading ? <SkeletonStatGrid count={6} preset="wide" /> : <EnhancedProfitSummaryCards summary={filteredSummary} />}

      {loading ? (
        <SkeletonTable rows={5} columns={5} showAvatar={false} />
      ) : (
        <ProfitTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          summary={filteredSummary}
          matchProfits={filteredMatchProfits}
          shopProfits={filteredShopProfits}
          premiumProfits={filteredPremiumProfits}
          tipProfits={filteredTipProfits}
          transactionProfits={filteredTransactionProfits}
        />
      )}
    </div>
  );
}