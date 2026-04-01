"use client";

import React, { useRef, useState } from 'react';
import { X, MessageSquare, CheckCircle, Clock, Lock } from 'lucide-react';
import { useModalFocusTrap, useEscapeKey } from '@/hooks/ui';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import { ReplyComposer } from './ReplyComposer';
import TicketTimeline from './enhanced/TicketTimeline';
import InternalNotes from './communication/InternalNotes';
import TicketTags from './management/TicketTags';
import SLAIndicator from './management/SLAIndicator';
import StatusController from './management/StatusController';
import PriorityManager from './management/PriorityManager';
import type { SupportTicket } from '@/types';
import type { TicketCategory } from '@/config/support/categorySeverity';

interface SupportConversationModalProps {
  ticket: SupportTicket;
  onClose: () => void;
  onSendReply: (message: string) => Promise<void>;
  onMarkResolved: () => Promise<void>;
  isSubmitting: boolean;
}

export function SupportConversationModal({
  ticket,
  onClose,
  onSendReply,
  onMarkResolved,
  isSubmitting,
}: SupportConversationModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<'conversation' | 'timeline' | 'notes'>('conversation');
  const [currentStatus, setCurrentStatus] = useState<'open' | 'in_progress' | 'resolved' | 'closed'>(ticket.status as any);
  const [currentPriority, setCurrentPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>(ticket.priority as any);

  useModalFocusTrap(modalRef, true);
  useEscapeKey(true, onClose);

  const handleStatusChange = (newStatus: typeof currentStatus) => {
    setCurrentStatus(newStatus);
    console.log('Status changed to:', newStatus);
    // TODO: Call API to update ticket status
  };

  const handlePriorityChange = (newPriority: typeof currentPriority) => {
    setCurrentPriority(newPriority);
    console.log('Priority changed to:', newPriority);
    // TODO: Call API to update ticket priority
  };

  return (
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-detail-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-gray-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-6 z-10">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="ticket-detail-title"
              className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5 text-brand-500" />
              Ticket #{ticket.id}
            </h2>
            <button
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400"
              aria-label="Close ticket details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* View Tabs */}
          <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 -mb-6">
            <button
              onClick={() => setActiveView('conversation')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeView === 'conversation'
                  ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-gray-600 dark:text-gray-400'
              }`}
            >
              <MessageSquare className="w-4 h-4 inline mr-2" />
              Conversation
            </button>
            <button
              onClick={() => setActiveView('timeline')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeView === 'timeline'
                  ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-gray-600 dark:text-gray-400'
              }`}
            >
              <Clock className="w-4 h-4 inline mr-2" />
              Timeline
            </button>
            <button
              onClick={() => setActiveView('notes')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeView === 'notes'
                  ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-gray-600 dark:text-gray-400'
              }`}
            >
              <Lock className="w-4 h-4 inline mr-2" />
              Internal Notes
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Conversation View */}
          {activeView === 'conversation' && (
            <div className="space-y-4">
              {/* Ticket Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">User</p>
                  <p className="font-medium text-gray-900 dark:text-white">{ticket.username}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="font-medium text-gray-900 dark:text-white">{ticket.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                  <p className="font-medium text-gray-900 dark:text-white capitalize">{ticket.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Created</p>
                  <p className="font-medium text-gray-900 dark:text-white">{formatDateTime(ticket.createdAt)}</p>
                </div>
              </div>

              {/* Subject & Tags */}
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Subject</p>
                <p className="font-medium text-gray-900 dark:text-white mb-2">{ticket.subject}</p>
                <TicketTags 
                  tags={[
                    { id: '1', name: 'urgent', color: 'red' },
                    { id: '2', name: 'billing', color: 'blue' }
                  ]}
                />
              </div>

              {/* Status & Priority Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800">
                <div>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Ticket Status</p>
                  <StatusController
                    currentStatus={currentStatus}
                    onStatusChange={handleStatusChange}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Priority Level</p>
                  <PriorityManager
                    currentPriority={currentPriority}
                    category={ticket.category as TicketCategory}
                    onPriorityChange={handlePriorityChange}
                    disabled={isSubmitting}
                    showAutoSuggestion={true}
                  />
                </div>
              </div>

              {/* SLA Indicator */}
              <SLAIndicator status="warning" timeRemaining={45} slaType="response" />

              {/* Messages */}
              <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Messages</p>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {ticket.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-3 rounded-lg ${
                        msg.isAdmin
                          ? 'bg-brand-50 dark:bg-brand-500/10 ml-4'
                          : 'bg-gray-50 dark:bg-gray-800 mr-4'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {msg.senderName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{formatDateTime(msg.createdAt)}</p>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{msg.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reply Composer or Resolved State */}
              {ticket.status === 'resolved' ? (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-success-50 dark:bg-success-500/10 text-success-700 dark:text-success-400">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">This ticket has been resolved</span>
                </div>
              ) : (
                <div className="space-y-3">
                  <ReplyComposer onSendReply={onSendReply} isSubmitting={isSubmitting} />
                  
                  <button
                    onClick={onMarkResolved}
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-2 text-sm font-medium text-white hover:bg-success-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Mark as Resolved
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Timeline View */}
          {activeView === 'timeline' && (
            <TicketTimeline />
          )}

          {/* Internal Notes View */}
          {activeView === 'notes' && (
            <InternalNotes />
          )}
        </div>
      </div>
    </div>
  );
}
