'use client';

import { type LucideIcon } from 'lucide-react';

type SectionHeaderProps = {
  icon: LucideIcon;
  title: string;
  badge?: {
    text: string;
    className?: string;
  };
  iconClassName?: string;
};

export default function SectionHeader({ icon: Icon, title, badge, iconClassName }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${iconClassName || 'bg-white/5 text-white/60'}`}>
          <Icon className="h-4 w-4" aria-hidden />
        </div>
        <h2 className="font-bold text-white">{title}</h2>
        {badge && (
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${badge.className || 'bg-white/10 text-white/70'}`}>
            {badge.text}
          </span>
        )}
      </div>
    </div>
  );
}
