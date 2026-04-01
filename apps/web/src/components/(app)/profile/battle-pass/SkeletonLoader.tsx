/**
 * Shared skeleton loaders for battle pass components
 */

export function ProgressCardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#131b36] via-[#0a0f1f] to-[#050814] p-4 sm:p-6">
      <div className="h-32 animate-pulse rounded-xl bg-white/5" />
    </div>
  );
}

export function RewardCardSkeleton() {
  return (
    <div className="h-20 animate-pulse rounded-xl bg-white/5" />
  );
}

export function RewardsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(count)].map((_, i) => (
        <RewardCardSkeleton key={i} />
      ))}
    </div>
  );
}