import type { ReactNode } from 'react';

export type ProfileSectionProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
};

export default function ProfileSection({ title, description, children, className, action }: ProfileSectionProps) {
  return (
    <section
      className={`overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] sm:p-5 ${className ?? ''}`}
    >
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white sm:text-base">{title}</h2>
          {description && (
            <p className="mt-0.5 text-xs text-gray-500 dark:text-white/60 sm:text-sm">{description}</p>
          )}
        </div>
        {action && <div>{action}</div>}
      </header>
      <div>{children}</div>
    </section>
  );
}
