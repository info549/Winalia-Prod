import { WinaMatchClient } from '@/components/(app)/winamatch';
import { MOCK_MATCHES, MOCK_FAVORITE_MATCHES, USER_MATCH_IDS } from '@/data/mocks/winaMatchMocks';

export default function WinaMatchPage() {
  return (
    <WinaMatchClient
      initialMatches={MOCK_MATCHES}
      initialFavorites={MOCK_FAVORITE_MATCHES}
      userMatchIds={USER_MATCH_IDS}
    />
  );
}