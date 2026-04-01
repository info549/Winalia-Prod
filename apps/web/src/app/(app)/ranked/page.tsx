import { RankedClient } from '@/components/(app)/ranked';
import {
  HERO_METRICS,
  HERO_QUEUE,
  TOP10_PRIZES,
  RANKED_PLAYERS,
  RANKED_RECENT_MATCHES,
  YOUR_STATS,
} from '@/data/mocks/rankedMocks';

export default function RankedPage() {
  return (
    <RankedClient
      initialPlayers={RANKED_PLAYERS}
      initialHeroMetrics={HERO_METRICS}
      initialHeroQueue={HERO_QUEUE}
      initialRecentMatches={RANKED_RECENT_MATCHES}
      initialYourStats={YOUR_STATS}
      prizes={TOP10_PRIZES}
    />
  );
}