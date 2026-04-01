"use client";

import React from 'react';
import { Globe, Image as ImageIcon } from 'lucide-react';
import { SITE_DOMAIN } from '@/lib/blog/seoValidation';

interface SocialPreviewProps {
  title: string;
  description: string;
  imageUrl: string;
  domain?: string;
}

export default function SocialPreview({
  title,
  description,
  imageUrl,
  domain = SITE_DOMAIN,
}: SocialPreviewProps) {
  const displayTitle = title || 'Page Title';
  const displayDesc = description || 'Page description will appear here...';

  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-800">
      {/* OG Image */}
      <div className="relative w-full h-[180px] bg-gray-100 dark:bg-gray-700">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="OG Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 dark:text-gray-500">
            <ImageIcon className="w-8 h-8 mb-1" />
            <span className="text-xs">No OG image set</span>
          </div>
        )}
      </div>

      {/* Text content */}
      <div className="px-3 py-2.5 space-y-0.5">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
          <Globe className="w-3 h-3" />
          <span>{domain}</span>
        </div>
        <p className="text-sm font-semibold text-gray-900 dark:text-white leading-snug line-clamp-2">
          {displayTitle}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
          {displayDesc}
        </p>
      </div>
    </div>
  );
}
