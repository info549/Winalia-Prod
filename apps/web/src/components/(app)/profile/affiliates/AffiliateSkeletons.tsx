export function AffiliateHeroSkeleton() {
  return (
    <div className="h-48 rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] animate-pulse" />
  );
}

export function AffiliateStatsGridSkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-24 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] animate-pulse" />
      ))}
    </div>
  );
}

export function AffiliateListSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-20 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d] animate-pulse" />
      ))}
    </div>
  );
}