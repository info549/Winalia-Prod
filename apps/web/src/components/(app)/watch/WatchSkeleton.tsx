'use client';

export default function WatchSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="animate-pulse rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/5 dark:bg-white/5">
          <div className="aspect-video rounded-xl bg-gray-200 dark:bg-white/10" />
          <div className="mt-3 h-4 w-3/4 rounded bg-gray-200 dark:bg-white/10" />
          <div className="mt-2 h-3 w-1/2 rounded bg-gray-200 dark:bg-white/10" />
        </div>
      ))}
    </div>
  );
}
