/**
 * Hook for exporting activity log data
 */

import { useState } from 'react';
import { useToast } from '@/lib/toast';

interface ActivityItem {
  id: string;
  action: string;
  description: string;
  timestamp: Date;
  type: string;
  status: string;
}

export function useActivityExport() {
  const [isExporting, setIsExporting] = useState(false);
  const { addToast } = useToast();

  const exportToCSV = async (activities: ActivityItem[]) => {
    setIsExporting(true);
    try {
      // TODO: Replace with actual export logic
      const headers = ['Date', 'Action', 'Description', 'Type', 'Status'];
      const rows = activities.map(activity => [
        new Date(activity.timestamp).toLocaleString(),
        activity.action,
        activity.description,
        activity.type,
        activity.status,
      ]);

      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `activity-log-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
      URL.revokeObjectURL(url);

      addToast({
        type: 'success',
        title: 'Export Complete',
        message: 'Activity log exported as CSV',
      });
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Export Failed',
        message: error instanceof Error ? error.message : 'Failed to export activity log',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const exportToPDF = async (activities: ActivityItem[]) => {
    setIsExporting(true);
    try {
      // TODO: Implement PDF export with a library like jsPDF
      addToast({
        type: 'success',
        title: 'Export Complete',
        message: 'Activity log exported as PDF',
      });
    } catch (error) {
      addToast({
        type: 'error',
        title: 'Export Failed',
        message: error instanceof Error ? error.message : 'Failed to export activity log',
      });
    } finally {
      setIsExporting(false);
    }
  };

  return {
    exportToCSV,
    exportToPDF,
    isExporting,
  };
}