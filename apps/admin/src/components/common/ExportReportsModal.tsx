import React, { useState } from 'react';
import { X, Download, Calendar, FileText, Loader2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface ExportReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ReportType = 'deposits' | 'withdrawals' | 'users' | 'transactions' | 'kyc' | 'disputes' | 'tickets' | 'all';
type ExportFormat = 'csv' | 'pdf' | 'excel';

const reportTypes = [
  { value: 'deposits', label: 'Deposits Report' },
  { value: 'withdrawals', label: 'Withdrawals Report' },
  { value: 'users', label: 'Users Report' },
  { value: 'transactions', label: 'All Transactions' },
  { value: 'kyc', label: 'KYC Submissions' },
  { value: 'disputes', label: 'Disputes Report' },
  { value: 'tickets', label: 'Support Tickets' },
  { value: 'all', label: 'Complete Data Export' },
];

const exportFormats = [
  { value: 'csv', label: 'CSV', icon: '📊' },
  { value: 'pdf', label: 'PDF', icon: '📄' },
  { value: 'excel', label: 'Excel', icon: '📈' },
];

export function ExportReportsModal({ isOpen, onClose }: ExportReportsModalProps) {
  const { addToast } = useToast();
  const [reportType, setReportType] = useState<ReportType>('deposits');
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  const handleExport = async () => {
    // Validate dates
    if (dateFrom && dateTo && new Date(dateFrom) > new Date(dateTo)) {
      addToast({ type: 'error', title: 'Invalid date range', message: 'Start date must be before end date' });
      return;
    }

    setIsExporting(true);

    // Simulate export process
    setTimeout(() => {
      const reportLabel = reportTypes.find(r => r.value === reportType)?.label || 'Report';
      const dateRange = dateFrom && dateTo ? `_${dateFrom}_to_${dateTo}` : '';
      const filename = `${reportType}${dateRange}.${format}`;

      // Generate mock data based on report type
      const mockData = generateMockData(reportType, dateFrom, dateTo);
      
      // Create and download file
      if (format === 'csv') {
        downloadCSV(mockData, filename);
      } else if (format === 'pdf') {
        downloadPDF(reportLabel, filename);
      } else {
        downloadExcel(mockData, filename);
      }

      addToast({ type: 'success', title: 'Export successful', message: `${reportLabel} exported as ${format.toUpperCase()}` });
      setIsExporting(false);
      onClose();
    }, 1500);
  };

  const generateMockData = (type: ReportType, from: string, to: string) => {
    const headers = {
      deposits: ['ID', 'User', 'Amount', 'Method', 'Status', 'Date'],
      withdrawals: ['ID', 'User', 'Amount', 'Method', 'Status', 'Date'],
      users: ['ID', 'Username', 'Email', 'Role', 'Status', 'Joined'],
      transactions: ['ID', 'Type', 'User', 'Amount', 'Status', 'Date'],
      kyc: ['ID', 'User', 'Status', 'Document Type', 'Submitted', 'Reviewed'],
      disputes: ['ID', 'Reporter', 'Reported', 'Reason', 'Status', 'Date'],
      tickets: ['ID', 'User', 'Subject', 'Priority', 'Status', 'Created'],
      all: ['Type', 'ID', 'Description', 'Amount', 'Status', 'Date'],
    };

    const rows = Array.from({ length: 50 }, (_, i) => {
      const date = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      
      switch (type) {
        case 'deposits':
          return [i + 1, `user_${i}`, `$${(Math.random() * 1000).toFixed(2)}`, 'Credit Card', 'Completed', dateStr];
        case 'withdrawals':
          return [i + 1, `user_${i}`, `$${(Math.random() * 500).toFixed(2)}`, 'PayPal', 'Pending', dateStr];
        case 'users':
          return [i + 1, `user_${i}`, `user${i}@example.com`, 'User', 'Active', dateStr];
        case 'kyc':
          return [i + 1, `user_${i}`, 'Pending', 'Passport', dateStr, '-'];
        case 'disputes':
          return [i + 1, `user_${i}`, `user_${i + 1}`, 'Cheating', 'Open', dateStr];
        case 'tickets':
          return [i + 1, `user_${i}`, 'Payment Issue', 'High', 'Open', dateStr];
        default:
          return ['Transaction', i + 1, 'Deposit', `$${(Math.random() * 1000).toFixed(2)}`, 'Completed', dateStr];
      }
    });

    return [headers[type], ...rows];
  };

  const downloadCSV = (data: any[][], filename: string) => {
    const csv = data.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const downloadPDF = (reportLabel: string, filename: string) => {
    // Mock PDF download (in real implementation, use a library like jsPDF)
    const content = `${reportLabel}\nGenerated: ${new Date().toLocaleString()}\n\nThis is a mock PDF export.`;
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const downloadExcel = (data: any[][], filename: string) => {
    // Mock Excel download (in real implementation, use a library like xlsx)
    const csv = data.map(row => row.join('\t')).join('\n');
    const blob = new Blob([csv], { type: 'application/vnd.ms-excel' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div 
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl max-w-lg w-full border border-gray-200 dark:border-gray-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-500/20 flex items-center justify-center">
              <Download className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Export Reports</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Download data in your preferred format</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Report Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value as ReportType)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            >
              {reportTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Date Range (Optional)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  placeholder="From"
                />
              </div>
              <div>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
                  placeholder="To"
                />
              </div>
            </div>
          </div>

          {/* Export Format */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Export Format
            </label>
            <div className="grid grid-cols-3 gap-3">
              {exportFormats.map((fmt) => (
                <button
                  key={fmt.value}
                  onClick={() => setFormat(fmt.value as ExportFormat)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    format === fmt.value
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{fmt.icon}</div>
                  <div className={`text-sm font-medium ${
                    format === fmt.value
                      ? 'text-brand-600 dark:text-brand-400'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {fmt.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={onClose}
            disabled={isExporting}
            className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-6 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-medium transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Export Report
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
