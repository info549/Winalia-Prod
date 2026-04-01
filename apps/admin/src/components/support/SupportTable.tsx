import React, { useState } from 'react';
import { Eye, MessageSquare, AlertTriangle, Zap, Info } from 'lucide-react';
import { EmptyState } from '@/components/common';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import { priorityLevels } from '@/config/support/categorySeverity';
import type { SupportTicket } from '@/types';

interface SupportTableProps {
  tickets: SupportTicket[];
  onViewTicket: (ticket: SupportTicket) => void;
  selectedTickets?: string[];
  onSelectionChange?: (ticketIds: string[]) => void;
}

export function SupportTable({ 
  tickets, 
  onViewTicket,
  selectedTickets = [],
  onSelectionChange 
}: SupportTableProps) {
  const handleSelectAll = (checked: boolean) => {
    if (onSelectionChange) {
      onSelectionChange(checked ? tickets.map(t => t.id) : []);
    }
  };

  const handleSelectTicket = (ticketId: string, checked: boolean) => {
    if (onSelectionChange) {
      const newSelection = checked
        ? [...selectedTickets, ticketId]
        : selectedTickets.filter(id => id !== ticketId);
      onSelectionChange(newSelection);
    }
  };

  const allSelected = tickets.length > 0 && selectedTickets.length === tickets.length;
  const someSelected = selectedTickets.length > 0 && selectedTickets.length < tickets.length;

  const getPriorityIcon = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'urgent':
        return Zap;
      case 'high':
      case 'medium':
        return AlertTriangle;
      default:
        return Info;
    }
  };

  const getPriorityData = (priority: string) => {
    const key = priority.toLowerCase() as keyof typeof priorityLevels;
    return priorityLevels[key] || priorityLevels.medium;
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[640px]">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800">
            {onSelectionChange && (
              <th className="px-4 py-3 w-12">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={input => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-brand-600 focus:ring-brand-500"
                />
              </th>
            )}
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Subject</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">User</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Category</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Priority</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Status</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Date</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td colSpan={onSelectionChange ? 8 : 7}>
                <EmptyState
                  illustration={MessageSquare}
                  label="No tickets found"
                  description="No support tickets match your current filters."
                />
              </td>
            </tr>
          ) : (
            tickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
              >
                {onSelectionChange && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedTickets.includes(ticket.id)}
                      onChange={(e) => handleSelectTicket(ticket.id, e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-brand-600 focus:ring-brand-500"
                    />
                  </td>
                )}
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900 dark:text-white truncate max-w-[200px]">
                    {ticket.subject}
                  </p>
                </td>
                <td className="px-4 py-3 text-gray-900 dark:text-white">{ticket.username}</td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400 capitalize">{ticket.category}</td>
                <td className="px-4 py-3">
                  {(() => {
                    const priorityData = getPriorityData(ticket.priority);
                    const PriorityIcon = getPriorityIcon(ticket.priority);
                    return (
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg ${priorityData.bg} flex items-center justify-center`}>
                          <PriorityIcon className={`w-4 h-4 ${priorityData.color}`} />
                        </div>
                        <span className={`text-sm font-medium ${priorityData.color}`}>
                          {priorityData.label}
                        </span>
                      </div>
                    );
                  })()}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                      ticket.status
                    )}`}
                  >
                    {ticket.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400">{formatDateTime(ticket.createdAt)}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => onViewTicket(ticket)}
                    className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-brand-500"
                    aria-label="View ticket"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}