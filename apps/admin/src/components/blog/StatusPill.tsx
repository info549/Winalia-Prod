"use client";

import React from 'react';
import { getStatusClasses, getStatusLabel } from '@/lib/blog/statusUtils';
import type { BlogArticleStatus } from '@/types';

interface StatusPillProps {
  status: BlogArticleStatus;
  className?: string;
}

export default function StatusPill({ status, className = '' }: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusClasses(status)} ${className}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}
