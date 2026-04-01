"use client";

import React, { useState } from 'react';
import { Monitor, Tablet, Smartphone, Sun, Moon } from 'lucide-react';
import EditorPreview from '../EditorPreview';

interface DevicePreviewProps {
  content: string;
  title?: string;
}

type DeviceType = 'desktop' | 'tablet' | 'mobile';
type ThemeMode = 'light' | 'dark';

const DEVICE_SIZES = {
  desktop: { width: '100%', height: '100%', label: 'Desktop (1920px)' },
  tablet: { width: '768px', height: '1024px', label: 'Tablet (768px)' },
  mobile: { width: '375px', height: '667px', label: 'Mobile (375px)' },
};

export default function DevicePreview({ content, title }: DevicePreviewProps) {
  const [device, setDevice] = useState<DeviceType>('desktop');
  const [theme, setTheme] = useState<ThemeMode>('light');

  return (
    <div className="flex flex-col h-full bg-gray-100 dark:bg-gray-950">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Device Preview
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {DEVICE_SIZES[device].label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Device Selector */}
          <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <button
              onClick={() => setDevice('desktop')}
              title="Desktop View"
              className={`p-2 rounded-md transition-colors ${
                device === 'desktop'
                  ? 'bg-white dark:bg-gray-700 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDevice('tablet')}
              title="Tablet View"
              className={`p-2 rounded-md transition-colors ${
                device === 'tablet'
                  ? 'bg-white dark:bg-gray-700 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Tablet className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDevice('mobile')}
              title="Mobile View"
              className={`p-2 rounded-md transition-colors ${
                device === 'mobile'
                  ? 'bg-white dark:bg-gray-700 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          {/* Theme Toggle */}
          <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <button
              onClick={() => setTheme('light')}
              title="Light Mode"
              className={`p-2 rounded-md transition-colors ${
                theme === 'light'
                  ? 'bg-white dark:bg-gray-700 text-yellow-600 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTheme('dark')}
              title="Dark Mode"
              className={`p-2 rounded-md transition-colors ${
                theme === 'dark'
                  ? 'bg-white dark:bg-gray-700 text-purple-600 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Preview Container */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
        <div
          className={`bg-white rounded-lg shadow-2xl overflow-hidden transition-all duration-300 ${
            theme === 'dark' ? 'dark' : ''
          }`}
          style={{
            width: DEVICE_SIZES[device].width,
            height: device === 'desktop' ? 'auto' : DEVICE_SIZES[device].height,
            maxWidth: '100%',
            maxHeight: device === 'desktop' ? 'none' : '100%',
          }}
        >
          <div className={`h-full overflow-y-auto ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
            {/* Browser Chrome (for desktop/tablet) */}
            {device !== 'mobile' && (
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 px-3 py-1 bg-white dark:bg-gray-900 rounded text-xs text-gray-500 dark:text-gray-400">
                  https://winalia.com/blog/article
                </div>
              </div>
            )}

            {/* Article Content */}
            <div className={`p-6 ${device === 'mobile' ? 'p-4' : ''}`}>
              <EditorPreview content={content} title={title} />
            </div>
          </div>
        </div>
      </div>

      {/* Breakpoint Indicators */}
      <div className="px-4 py-2 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-center gap-4 text-xs text-gray-500 dark:text-gray-400">
          <span className={device === 'mobile' ? 'text-brand-600 dark:text-brand-400 font-medium' : ''}>
            Mobile: &lt; 640px
          </span>
          <span>•</span>
          <span className={device === 'tablet' ? 'text-brand-600 dark:text-brand-400 font-medium' : ''}>
            Tablet: 640px - 1024px
          </span>
          <span>•</span>
          <span className={device === 'desktop' ? 'text-brand-600 dark:text-brand-400 font-medium' : ''}>
            Desktop: &gt; 1024px
          </span>
        </div>
      </div>
    </div>
  );
}
