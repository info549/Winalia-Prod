import { Suspense } from 'react';
import { WatchClient, WatchSkeleton } from '@/components/(app)/watch';
import { getStreams } from '@/lib/(app)/watch/service';

async function WatchContent() {
  const { streams, totalViewers, liveCount } = await getStreams();
  
  return (
    <WatchClient 
      streams={streams} 
      totalViewers={totalViewers}
      liveCount={liveCount}
    />
  );
}

export default function WatchPage() {
  return (
    <Suspense fallback={<WatchSkeleton />}>
      <WatchContent />
    </Suspense>
  );
}