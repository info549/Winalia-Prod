"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { BarChart3, Users, Settings, Ticket } from "lucide-react";
import { ErrorBanner, SkeletonStatGrid, SkeletonTable } from "@/components/common";
import { usePersistentFilters, useSupportData } from "@/hooks/data";
import { defaultFilterState } from '@/config/features';
import { useSupportActions } from "@/hooks/actions";
import { useToast } from '@/lib/toast';
import {
  EnhancedSupportStats,
  CategoryBreakdownChart,
  TicketTrendsChart,
  SupportFilters,
  SupportTable,
  BulkActionsToolbar,
  AdvancedFilters,
  AgentPerformancePanel,
  AgentLeaderboard,
  CannedResponses,
  AutomationRules,
} from "@/components/support";

// Lazy load modal
const SupportConversationModal = dynamic(
  () => import('@/components/support').then(mod => ({ default: mod.SupportConversationModal })),
  { ssr: false }
);

export default function SupportPage() {
  // Tab state
  const [activeTab, setActiveTab] = useState<'tickets' | 'analytics' | 'agents' | 'settings'>('tickets');
  const [selectedTickets, setSelectedTickets] = useState<string[]>([]);
  const [firstResponseSLA, setFirstResponseSLA] = useState(60);
  const [resolutionSLA, setResolutionSLA] = useState(24);
  const { addToast } = useToast();

  // Filters
  const { filters, updateFilter } = usePersistentFilters(
    'support',
    defaultFilterState,
    { syncToUrl: true }
  );

  // Data and actions
  const { filteredTickets, selectedTicket, setSelectedTicket, stats, loading, error, refetch } = useSupportData({
    searchQuery: filters.searchQuery,
    statusFilter: filters.statusFilter,
  });

  const { sendReply, markResolved, isSubmitting, error: actionError } = useSupportActions();

  // Handlers
  const handleSendReply = async (message: string) => {
    if (!selectedTicket) return;
    const success = await sendReply(selectedTicket.id, message);
    if (success) {
      // In a real app, this would update the ticket's messages
      // For now, we just show the success toast
    }
  };

  const handleMarkResolved = async () => {
    if (!selectedTicket) return;
    const success = await markResolved(selectedTicket.id);
    if (success) {
      setSelectedTicket(null);
    }
  };

  const handleBulkAction = (action: string, ids?: string[]) => {
    const ticketIds = ids || selectedTickets;
    console.log('Bulk action:', action, ticketIds);
    setSelectedTickets([]);
  };

  const handleApplyFilters = (filters: any) => {
    console.log('Applying filters:', filters);
  };

  return (
    <div className="space-y-8 fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          <span className="gradient-text">Support</span> Tickets
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage and respond to user support requests.
        </p>
      </div>

      {error && <ErrorBanner message={error.message} onRetry={refetch} />}
      {actionError && <ErrorBanner message={actionError.message} variant="warning" onDismiss={() => {}} />}

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => setActiveTab('tickets')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'tickets'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Ticket className="w-4 h-4" />
          Tickets
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'analytics'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Analytics
        </button>
        <button
          onClick={() => setActiveTab('agents')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'agents'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          Agents
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'settings'
              ? 'border-brand-500 text-brand-600 dark:text-brand-400'
              : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>

      {/* Tickets Tab */}
      {activeTab === 'tickets' && (
        <>
          {loading ? (
            <SkeletonStatGrid count={8} preset="wide" />
          ) : (
            <EnhancedSupportStats 
              stats={{
                ...stats,
                avgResponseTime: 15,
                avgResolutionTime: 4,
                satisfactionScore: 92,
                slaCompliance: 87,
              }}
              trends={{
                total: 12,
                open: -8,
                inProgress: 5,
                resolved: 15,
                responseTime: -10,
                resolutionTime: -5,
              }}
            />
          )}

          {loading ? (
            <SkeletonTable rows={4} columns={6} />
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 overflow-hidden">
              <div className="p-4 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between gap-4">
                  <SupportFilters
                    searchQuery={filters.searchQuery}
                    statusFilter={filters.statusFilter}
                    onSearchChange={(query) => updateFilter('searchQuery', query)}
                    onStatusChange={(status) => updateFilter('statusFilter', status)}
                  />
                  <AdvancedFilters
                    onApplyFilters={handleApplyFilters}
                    onClearFilters={() => console.log('Clear filters')}
                  />
                </div>
              </div>

              <SupportTable 
                tickets={filteredTickets} 
                onViewTicket={setSelectedTicket}
                selectedTickets={selectedTickets}
                onSelectionChange={setSelectedTickets}
              />
            </div>
          )}

          <BulkActionsToolbar
            selectedCount={selectedTickets.length}
            onClearSelection={() => setSelectedTickets([])}
            onBulkStatusChange={(status) => handleBulkAction('status', selectedTickets)}
            onBulkAssign={() => handleBulkAction('assign', selectedTickets)}
            onBulkPriorityChange={(priority) => handleBulkAction('priority', selectedTickets)}
            onBulkTag={() => handleBulkAction('tag', selectedTickets)}
            onBulkArchive={() => handleBulkAction('archive', selectedTickets)}
            onBulkDelete={() => handleBulkAction('delete', selectedTickets)}
          />
        </>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <>
          {loading ? (
            <SkeletonStatGrid count={8} preset="wide" />
          ) : (
            <EnhancedSupportStats 
              stats={{
                ...stats,
                avgResponseTime: 15,
                avgResolutionTime: 4,
                satisfactionScore: 92,
                slaCompliance: 87,
              }}
              trends={{
                total: 12,
                open: -8,
                inProgress: 5,
                resolved: 15,
                responseTime: -10,
                resolutionTime: -5,
              }}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TicketTrendsChart />
            <CategoryBreakdownChart />
          </div>
        </>
      )}

      {/* Agents Tab */}
      {activeTab === 'agents' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AgentPerformancePanel />
          <AgentLeaderboard metric="resolutions" />
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CannedResponses />
            <AutomationRules />
          </div>
          
          <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              SLA Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  First Response SLA
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={firstResponseSLA}
                    onChange={(e) => setFirstResponseSLA(Number(e.target.value))}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                  <span className="text-sm text-gray-500 dark:text-gray-400">minutes</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Resolution SLA
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={resolutionSLA}
                    onChange={(e) => setResolutionSLA(Number(e.target.value))}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
                  />
                  <span className="text-sm text-gray-500 dark:text-gray-400">hours</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => {
                console.log('SLA Settings saved:', { firstResponseSLA, resolutionSLA });
                // TODO: Call API to save settings
                addToast({
                  type: 'success',
                  title: 'Settings Saved',
                  message: `First Response SLA: ${firstResponseSLA} minutes, Resolution SLA: ${resolutionSLA} hours`
                });
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm font-medium"
            >
              Save Settings
            </button>
          </div>
        </div>
      )}

      {selectedTicket && (
        <SupportConversationModal
          ticket={selectedTicket}
          onClose={() => setSelectedTicket(null)}
          onSendReply={handleSendReply}
          onMarkResolved={handleMarkResolved}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}