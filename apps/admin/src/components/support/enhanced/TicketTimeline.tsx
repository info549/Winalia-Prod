"use client";

import React from 'react';
import { 
  Clock, MessageSquare, UserPlus, AlertTriangle, 
  CheckCircle2, Tag, Edit2, Archive 
} from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

interface TimelineEvent {
  id: string;
  type: 'created' | 'message' | 'status_change' | 'assignment' | 'priority_change' | 'tag_added' | 'resolved';
  timestamp: string;
  actor: string;
  description: string;
  details?: string;
}

interface TicketTimelineProps {
  events?: TimelineEvent[];
}

export default function TicketTimeline({ events }: TicketTimelineProps) {
  const defaultEvents: TimelineEvent[] = [
    {
      id: '1',
      type: 'created',
      timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
      actor: 'John Smith',
      description: 'Ticket created',
      details: 'Initial support request submitted',
    },
    {
      id: '2',
      type: 'assignment',
      timestamp: new Date(Date.now() - 86400000 * 2 + 3600000).toISOString(),
      actor: 'System',
      description: 'Assigned to Jane Doe',
      details: 'Auto-assigned based on category',
    },
    {
      id: '3',
      type: 'message',
      timestamp: new Date(Date.now() - 86400000 * 2 + 7200000).toISOString(),
      actor: 'Jane Doe',
      description: 'Sent response',
      details: 'First response sent to customer',
    },
    {
      id: '4',
      type: 'status_change',
      timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
      actor: 'Jane Doe',
      description: 'Status changed to In Progress',
    },
    {
      id: '5',
      type: 'priority_change',
      timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
      actor: 'Bob Wilson',
      description: 'Priority changed to High',
      details: 'Escalated due to customer request',
    },
    {
      id: '6',
      type: 'tag_added',
      timestamp: new Date(Date.now() - 3600000 * 6).toISOString(),
      actor: 'Jane Doe',
      description: 'Added tag: urgent',
    },
    {
      id: '7',
      type: 'resolved',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      actor: 'Jane Doe',
      description: 'Ticket resolved',
      details: 'Issue successfully resolved',
    },
  ];

  const timelineEvents = events || defaultEvents;

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'created':
        return { icon: Clock, color: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-100 dark:bg-brand-500/20' };
      case 'message':
        return { icon: MessageSquare, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-500/20' };
      case 'assignment':
        return { icon: UserPlus, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-500/20' };
      case 'status_change':
        return { icon: Edit2, color: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-100 dark:bg-cyan-500/20' };
      case 'priority_change':
        return { icon: AlertTriangle, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-500/20' };
      case 'tag_added':
        return { icon: Tag, color: 'text-pink-600 dark:text-pink-400', bg: 'bg-pink-100 dark:bg-pink-500/20' };
      case 'resolved':
        return { icon: CheckCircle2, color: 'text-success-600 dark:text-success-400', bg: 'bg-success-100 dark:bg-success-500/20' };
      default:
        return { icon: Clock, color: 'text-gray-600 dark:text-gray-400', bg: 'bg-gray-100 dark:bg-gray-500/20' };
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Ticket Timeline
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Complete history of ticket events
        </p>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800" />

        <div className="space-y-6">
          {timelineEvents.map((event, index) => {
            const config = getEventIcon(event.type);
            const Icon = config.icon;
            const isLast = index === timelineEvents.length - 1;

            return (
              <div key={event.id} className="relative flex gap-4">
                {/* Icon */}
                <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${config.color}`} />
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {event.description}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        by {event.actor}
                      </p>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDateTime(event.timestamp)}
                    </span>
                  </div>
                  {event.details && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {event.details}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">Total Events</span>
          <span className="font-semibold text-gray-900 dark:text-white">{timelineEvents.length}</span>
        </div>
      </div>
    </div>
  );
}
