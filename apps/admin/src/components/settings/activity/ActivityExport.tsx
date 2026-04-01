import React from 'react';
import { Download, FileText, FileSpreadsheet } from 'lucide-react';

interface ActivityExportProps {
  onExportCSV: () => void;
  onExportPDF: () => void;
  isExporting?: boolean;
}

export function ActivityExport({ onExportCSV, onExportPDF, isExporting = false }: ActivityExportProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onExportCSV}
        disabled={isExporting}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Export as CSV"
      >
        <FileSpreadsheet className="w-4 h-4" />
        <span className="hidden sm:inline">CSV</span>
      </button>
      <button
        onClick={onExportPDF}
        disabled={isExporting}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title="Export as PDF"
      >
        <FileText className="w-4 h-4" />
        <span className="hidden sm:inline">PDF</span>
      </button>
    </div>
  );
}
