interface GridSkeletonProps {
  count?: number;
}

export function GridSkeleton({ count = 6 }: GridSkeletonProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="h-48 animate-pulse rounded-2xl bg-gray-200 dark:bg-white/5" />
      ))}
    </div>
  );
}