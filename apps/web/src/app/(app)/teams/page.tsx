import { getTeamsData } from '@/lib/(app)/teams/service';
import TeamsClient from '@/components/(app)/teams/TeamsClient';
import TeamsError from '@/components/(app)/teams/TeamsError';
import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';

/**
 * Teams Page - Server Component
 * Fetches initial teams data and passes it to the client component.
 */
export default async function TeamsPage() {
  // Create Supabase client for authentication
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const teamsData = await getTeamsData(supabase);

  if (teamsData.error && teamsData.publicTeams.length === 0) {
    return <TeamsError message={teamsData.error} />;
  }

  return (
    <TeamsClient
      initialMyTeam={teamsData.myTeam}
      initialPublicTeams={teamsData.publicTeams}
      initialPendingInvites={teamsData.pendingInvites}
      initialPendingTeams={teamsData.pendingTeams}
      initialAvatarOptions={teamsData.avatarOptions}
      initialError={teamsData.error}
    />
  );
}