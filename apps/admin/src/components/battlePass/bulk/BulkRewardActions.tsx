'use client';

import React, { useState } from 'react';
import { Upload, Download, FileJson, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { useToast } from '@/lib/toast';
import type { BulkRewardImport } from '@/types/battlePass';

interface BulkRewardActionsProps {
  seasonId: string;
  onImportComplete?: () => void;
}

export function BulkRewardActions({ seasonId, onImportComplete }: BulkRewardActionsProps) {
  const { addToast } = useToast();
  const [isImporting, setIsImporting] = useState(false);
  const [importData, setImportData] = useState('');

  const handleExport = () => {
    // TODO: Implement actual export
    const sampleData = {
      seasonId,
      tiers: [
        {
          tier: 1,
          rewards: [
            { name: '5 Snipes', type: 'snipes', amount: 5, isPremium: false },
            { name: '1 Avatar', type: 'avatar', isPremium: true, iconUrl: '/avatars/tier1.png' }
          ]
        },
        {
          tier: 2,
          rewards: [
            { name: '1 Anti-Snipe', type: 'anti-snipes', amount: 1, isPremium: false },
            { name: '100 W-Coins', type: 'w-coins', amount: 100, isPremium: true }
          ]
        }
      ]
    };

    const dataStr = JSON.stringify(sampleData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `battle-pass-${seasonId}-export.json`;
    link.click();
    URL.revokeObjectURL(url);

    addToast({ 
      type: 'success', 
      title: 'Export Complete', 
      message: 'Rewards configuration downloaded' 
    });
  };

  const handleImport = () => {
    if (!importData.trim()) {
      addToast({ 
        type: 'error', 
        title: 'Import Failed', 
        message: 'Please paste JSON data to import' 
      });
      return;
    }

    setIsImporting(true);

    try {
      const parsed = JSON.parse(importData);
      
      // Validate structure
      if (!parsed.tiers || !Array.isArray(parsed.tiers)) {
        throw new Error('Invalid format: missing tiers array');
      }

      // TODO: Implement actual import API call
      setTimeout(() => {
        addToast({ 
          type: 'success', 
          title: 'Import Complete', 
          message: `Imported ${parsed.tiers.length} tiers with rewards` 
        });
        setImportData('');
        setIsImporting(false);
        onImportComplete?.();
      }, 1500);

    } catch (error) {
      addToast({ 
        type: 'error', 
        title: 'Import Failed', 
        message: error instanceof Error ? error.message : 'Invalid JSON format' 
      });
      setIsImporting(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setImportData(content);
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-text-color">Bulk Reward Operations</h3>
        <p className="text-sm text-text-color-secondary mt-1">
          Import or export reward configurations in bulk
        </p>
      </div>

      {/* Export Section */}
      <div className="rounded-xl border border-border-color bg-surface p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
            <Download className="w-6 h-6 text-blue-500" />
          </div>
          <div className="flex-1">
            <h4 className="text-base font-semibold text-text-color mb-2">Export Rewards</h4>
            <p className="text-sm text-text-color-secondary mb-4">
              Download the current reward configuration as JSON for backup or reuse
            </p>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              <FileJson className="w-4 h-4" />
              Export as JSON
            </button>
          </div>
        </div>
      </div>

      {/* Import Section */}
      <div className="rounded-xl border border-border-color bg-surface p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
            <Upload className="w-6 h-6 text-green-500" />
          </div>
          <div className="flex-1">
            <h4 className="text-base font-semibold text-text-color mb-2">Import Rewards</h4>
            <p className="text-sm text-text-color-secondary">
              Upload or paste JSON configuration to bulk import rewards
            </p>
          </div>
        </div>

        {/* File Upload */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-text-color mb-2">
            Upload JSON File
          </label>
          <div className="flex items-center gap-3">
            <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-border-color hover:border-brand-400 cursor-pointer transition-colors">
              <FileSpreadsheet className="w-5 h-5 text-text-color-secondary" />
              <span className="text-sm text-text-color-secondary">
                Choose file or drag here
              </span>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Manual Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-text-color mb-2">
            Or Paste JSON Data
          </label>
          <textarea
            value={importData}
            onChange={(e) => setImportData(e.target.value)}
            rows={10}
            placeholder={`{
  "seasonId": "season-1",
  "tiers": [
    {
      "tier": 1,
      "rewards": [
        {
          "name": "5 Snipes",
          "type": "snipes",
          "amount": 5,
          "isPremium": false
        }
      ]
    }
  ]
}`}
            className="w-full rounded-lg border border-border-color bg-surface-alt px-4 py-3 text-sm text-text-color font-mono focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-colors resize-none"
          />
        </div>

        {/* Warning */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-warning-100 dark:bg-warning-900/20 border border-warning-500/20 mb-4">
          <AlertCircle className="w-5 h-5 text-warning-600 dark:text-warning-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-warning-800 dark:text-warning-300">
              Warning: This will replace existing rewards
            </p>
            <p className="text-xs text-warning-700 dark:text-warning-400 mt-1">
              Make sure to backup your current configuration before importing
            </p>
          </div>
        </div>

        {/* Import Button */}
        <button
          onClick={handleImport}
          disabled={isImporting || !importData.trim()}
          className="w-full px-4 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isImporting ? 'Importing...' : 'Import Rewards'}
        </button>
      </div>

      {/* Format Documentation */}
      <div className="rounded-xl border border-border-color bg-surface p-6">
        <h4 className="text-base font-semibold text-text-color mb-3">JSON Format</h4>
        <div className="space-y-2 text-sm">
          <p className="text-text-color-secondary">
            The JSON file should contain an array of tiers with their rewards:
          </p>
          <ul className="list-disc list-inside space-y-1 text-text-color-secondary ml-2">
            <li><code className="text-xs bg-surface-alt px-1.5 py-0.5 rounded">tier</code>: Tier number (1-25)</li>
            <li><code className="text-xs bg-surface-alt px-1.5 py-0.5 rounded">rewards</code>: Array of reward objects</li>
            <li><code className="text-xs bg-surface-alt px-1.5 py-0.5 rounded">name</code>: Reward display name</li>
            <li><code className="text-xs bg-surface-alt px-1.5 py-0.5 rounded">type</code>: Reward type (avatar, w-coins, snipes, etc.)</li>
            <li><code className="text-xs bg-surface-alt px-1.5 py-0.5 rounded">amount</code>: Quantity (optional)</li>
            <li><code className="text-xs bg-surface-alt px-1.5 py-0.5 rounded">isPremium</code>: Boolean for premium rewards</li>
            <li><code className="text-xs bg-surface-alt px-1.5 py-0.5 rounded">iconUrl</code>: Icon path (optional)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
