import React from 'react';
import { Image, Video } from 'lucide-react';

interface EvidenceGridProps {
  evidenceUrls?: string[];
  title?: string;
}

export function EvidenceGrid({ evidenceUrls = [], title = "Evidence" }: EvidenceGridProps) {
  if (evidenceUrls.length === 0) {
    return (
      <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
        <h3 className="font-medium text-gray-900 dark:text-white mb-3">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">No evidence uploaded</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
      <h3 className="font-medium text-gray-900 dark:text-white mb-3">{title}</h3>
      <div className="grid grid-cols-2 gap-3">
        {evidenceUrls.map((url, index) => {
          const isVideo = url.includes('.mp4') || url.includes('.webm') || url.includes('video');
          
          return (
            <div
              key={index}
              className="aspect-video rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden group cursor-pointer hover:ring-2 hover:ring-brand-500"
            >
              {isVideo ? (
                <div className="flex flex-col items-center gap-2">
                  <Video className="w-8 h-8 text-gray-500 dark:text-gray-400" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">Video {index + 1}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Image className="w-8 h-8 text-gray-500 dark:text-gray-400" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">Screenshot {index + 1}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        Click to view full size
      </p>
    </div>
  );
}
