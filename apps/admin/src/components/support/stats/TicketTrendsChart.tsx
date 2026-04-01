"use client";

import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TrendData {
  date: string;
  tickets: number;
  resolved: number;
}

interface TicketTrendsChartProps {
  data?: TrendData[];
}

export default function TicketTrendsChart({ data }: TicketTrendsChartProps) {
  const defaultData: TrendData[] = [
    { date: 'Mon', tickets: 12, resolved: 8 },
    { date: 'Tue', tickets: 19, resolved: 14 },
    { date: 'Wed', tickets: 15, resolved: 11 },
    { date: 'Thu', tickets: 22, resolved: 18 },
    { date: 'Fri', tickets: 18, resolved: 15 },
    { date: 'Sat', tickets: 8, resolved: 6 },
    { date: 'Sun', tickets: 5, resolved: 4 },
  ];

  const trendData = data || defaultData;
  const maxValue = Math.max(...trendData.map(d => Math.max(d.tickets, d.resolved)));
  const totalTickets = trendData.reduce((sum, d) => sum + d.tickets, 0);
  const totalResolved = trendData.reduce((sum, d) => sum + d.resolved, 0);
  const resolutionRate = totalTickets > 0 ? Math.round((totalResolved / totalTickets) * 100) : 0;
  const trend = trendData[trendData.length - 1].tickets - trendData[0].tickets;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Ticket Trends
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Last 7 days activity
          </p>
        </div>
        <div className="flex items-center gap-2">
          {trend >= 0 ? (
            <TrendingUp className="w-5 h-5 text-error-600 dark:text-error-400" />
          ) : (
            <TrendingDown className="w-5 h-5 text-success-600 dark:text-success-400" />
          )}
          <span className={`text-sm font-medium ${trend >= 0 ? 'text-error-600' : 'text-success-600'}`}>
            {Math.abs(trend)} {trend >= 0 ? 'increase' : 'decrease'}
          </span>
        </div>
      </div>

      <div className="relative mb-6">
        <div className="flex items-end justify-between gap-2" style={{ height: '200px' }}>
          {trendData.map((item, index) => {
            const ticketHeightPx = (item.tickets / maxValue) * 180;
            const resolvedHeightPx = (item.resolved / maxValue) * 180;

            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end justify-center gap-1" style={{ height: '180px' }}>
                  <div className="relative flex-1 group">
                    <div
                      className="w-full bg-brand-500 dark:bg-brand-400 rounded-t-lg transition-all duration-300 hover:bg-brand-600"
                      style={{ height: `${ticketHeightPx}px` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                        {item.tickets} tickets
                      </div>
                    </div>
                  </div>
                  <div className="relative flex-1 group">
                    <div
                      className="w-full bg-success-500 dark:bg-success-400 rounded-t-lg transition-all duration-300 hover:bg-success-600"
                      style={{ height: `${resolvedHeightPx}px` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                        {item.resolved} resolved
                      </div>
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                  {item.date}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-brand-500"></div>
              <span className="text-xs text-gray-500 dark:text-gray-400">Total Tickets</span>
            </div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{totalTickets}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-success-500"></div>
              <span className="text-xs text-gray-500 dark:text-gray-400">Resolved</span>
            </div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{totalResolved}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-xs text-gray-500 dark:text-gray-400">Resolution Rate</span>
            </div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{resolutionRate}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
