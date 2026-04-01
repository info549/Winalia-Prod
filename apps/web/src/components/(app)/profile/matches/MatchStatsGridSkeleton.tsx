export function MatchStatsGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 shadow-lg dark:border-white/10 dark:from-[#131b36] dark:to-[#0a0f1d]">
          <div className="h-8 w-16 rounded bg-gray-200 animate-pulse mb-2 dark:bg-white/10" />
          <div className="h-3 w-20 rounded bg-gray-100 animate-pulse dark:bg-white/5" />
        </div>
      ))}
    </div>
  );
}