import type {
  Team,
  TeamMember,
  TeamPublic,
  TeamInvite,
  TeamAvatarOption,
  TeamsResponse,
  CreateTeamResult,
  InviteResult,
  JoinResult,
  UpdateTeamResult,
  RemoveMemberResult,
  DeleteTeamResult,
  TeamSettings,
} from './types';

// Avatar options are static
const REAL_AVATARS = [
  '/Avatars/Legendary/Drake.png',
  '/Avatars/Legendary/Messi.png',
  '/Avatars/Legendary/Eminem.png',
  '/Avatars/Legendary/McGregor.png',
  '/Avatars/Legendary/Neymar.png',
];

const MOCK_AVATAR_OPTIONS: TeamAvatarOption[] = REAL_AVATARS.map((src, i) => ({
  src,
  label: `Avatar ${i + 1}`,
}));

/**
 * Fetches teams data for the current user.
 * BRUTAL HONESTY: Requires these Supabase tables:
 * - teams (id, name, tag, logo, wins, losses, recruiting, invite_code)
 * - team_members (team_id, user_id, role, joined_at)
 * - team_invites (id, team_id, recipient_id, invited_by, status, created_at)
 */
export async function getTeamsData(supabase: any): Promise<TeamsResponse> {
  try {
    
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return {
        myTeam: null,
        publicTeams: [],
        pendingInvites: [],
        pendingTeams: [],
        avatarOptions: MOCK_AVATAR_OPTIONS,
      };
    }
    
    // Fetch user's team membership (with graceful error handling)
    let membership = null;
    try {
      const { data: membershipData, error: membershipError } = await supabase
        .from('team_members')
        .select('team_id, role')
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (!membershipError) {
        membership = membershipData;
      } else {
        console.log('[TeamsService] Membership table not found, using default');
      }
    } catch (error) {
      console.log('[TeamsService] Membership fetch failed, using default:', error);
    }
    
    let myTeam: Team | null = null;
    
    if (membership) {
      // Fetch full team data (with graceful error handling)
      try {
        const { data: teamData, error: teamError } = await supabase
          .from('teams')
          .select('*, team_members(user_id, role, profiles(username, avatar_url))')
          .eq('id', membership.team_id)
          .maybeSingle();
        
        if (teamData && !teamError) {
          myTeam = {
            id: teamData.id,
            name: teamData.name,
            tag: teamData.tag,
            logo: teamData.logo,
            wins: teamData.wins || 0,
            losses: teamData.losses || 0,
            recruiting: teamData.recruiting || false,
            members: teamData.team_members?.map((m: any) => ({
              id: m.user_id,
              username: m.profiles?.username || 'Unknown',
              role: m.role,
              avatar: m.profiles?.avatar_url,
              status: 'offline', // Would need presence service
            })) || [],
            inviteCode: teamData.invite_code,
            createdAt: teamData.created_at,
          };
        }
      } catch (error) {
        console.log('[TeamsService] Team data fetch failed, using default:', error);
      }
    }
    
    // Fetch public teams (with graceful error handling)
    let publicTeamsData = null;
    try {
      const { data: teamsData, error: publicError } = await supabase
        .from('teams')
        .select('id, name, tag, logo, wins, recruiting, team_members(count)')
        .eq('is_public', true)
        .order('created_at', { ascending: false })
        .limit(20);
      
      if (!publicError) {
        publicTeamsData = teamsData;
      } else {
        console.log('[TeamsService] Teams table not found, using default');
      }
    } catch (error) {
      console.log('[TeamsService] Public teams fetch failed, using default:', error);
    }
    
    const publicTeams: TeamPublic[] = publicTeamsData?.map((t: any) => ({
      id: t.id,
      name: t.name,
      tag: t.tag,
      members: t.team_members?.[0]?.count || 0,
      rank: 0, // Default rank for now
      wins: t.wins,
      logo: t.logo,
      recruiting: t.recruiting,
    })) || [];
    
    // Fetch pending invites (with graceful error handling)
    let invitesData = null;
    try {
      const { data: inviteData, error: invitesError } = await supabase
        .from('team_invites')
        .select('*, teams(name), inviter:profiles(username)')
        .eq('recipient_id', user.id)
        .eq('status', 'pending');
      
      if (!invitesError) {
        invitesData = inviteData;
      } else {
        console.log('[TeamsService] Team invites table not found, using default');
      }
    } catch (error) {
      console.log('[TeamsService] Invites fetch failed, using default:', error);
    }
    
    const pendingInvites: TeamInvite[] = invitesData?.map((i: any) => ({
      id: i.id,
      teamName: i.teams?.name || 'Unknown Team',
      invitedBy: i.inviter?.username || 'Unknown',
      date: new Date(i.created_at).toLocaleDateString(),
      teamId: i.team_id,
    })) || [];
    
    return {
      myTeam,
      publicTeams,
      pendingInvites,
      pendingTeams: [],
      avatarOptions: MOCK_AVATAR_OPTIONS,
    };
  } catch (error) {
    console.error('[TeamsService] Error:', error);
    return {
      myTeam: null,
      publicTeams: [],
      pendingInvites: [],
      pendingTeams: [],
      avatarOptions: MOCK_AVATAR_OPTIONS,
      error: 'Failed to load teams data.',
    };
  }
}

/**
 * Creates a new team.
 * BRUTAL HONESTY: Requires teams and team_members tables.
 */
export async function createTeam(supabase: any, name: string, logo?: string): Promise<CreateTeamResult> {
  try {
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, message: 'Not authenticated' };
    }
    
    if (!name || name.trim() === '') {
      return { success: false, message: 'Team name is required.' };
    }
    
    // Generate tag from name (first 3 chars uppercase)
    const tag = name.slice(0, 3).toUpperCase();
    
    // Create team with stored procedure
    const { data, error } = await supabase.rpc('create_team_with_member', {
      p_name: name.trim(),
      p_tag: tag,
      p_logo: logo || null,
      p_user_id: user.id,
    });
    
    if (error || !data) {
      return { success: false, message: error?.message || 'Failed to create team' };
    }
    
    const result = data?.[0];
    if (!result.success) {
      return { success: false, message: result.message };
    }
    
    return {
      success: true,
      message: result.message,
      teamId: result.team_id,
    };
  } catch (error) {
    console.error('[TeamsService] Create error:', error);
    return {
      success: false,
      message: 'An error occurred while creating the team.',
    };
  }
}

export async function invitePlayers(supabase: any, teamId: string, recipientIds: string[], message?: string): Promise<InviteResult> {
  try {
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, message: 'Not authenticated' };
    }
    
    const results = [];
    
    for (const recipientId of recipientIds) {
      const { data, error } = await supabase.rpc('invite_player_to_team', {
        p_team_id: teamId,
        p_recipient_id: recipientId,
        p_inviter_id: user.id,
        p_message: message || null,
      });
      
      if (error || !data) {
        results.push({ success: false, message: error?.message || 'Failed to send invite' });
      } else {
        const result = data?.[0];
        results.push({ success: result.success, message: result.message });
      }
    }
    
    const successCount = results.filter(r => r.success).length;
    
    return {
      success: successCount > 0,
      message: `Invited ${successCount}/${recipientIds.length} player(s) successfully!`,
    };
  } catch (error) {
    console.error('[TeamsService] Invite error:', error);
    return {
      success: false,
      message: 'An error occurred while sending invites.',
    };
  }
}

export async function acceptInvite(supabase: any, inviteId: string): Promise<JoinResult> {
  try {
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, message: 'Not authenticated' };
    }
    
    const { data, error } = await supabase.rpc('accept_team_invite', {
      p_invite_id: inviteId,
      p_user_id: user.id,
    });
    
    if (error || !data) {
      return { success: false, message: error?.message || 'Failed to accept invite' };
    }
    
    const result = data?.[0];
    return {
      success: result.success,
      message: result.message,
    };
  } catch (error) {
    console.error('[TeamsService] Accept invite error:', error);
    return {
      success: false,
      message: 'An error occurred while accepting the invite.',
    };
  }
}

export async function declineInvite(supabase: any, inviteId: string): Promise<JoinResult> {
  try {
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, message: 'Not authenticated' };
    }
    
    const { error } = await supabase
      .from('team_invites')
      .update({ status: 'declined' })
      .eq('id', inviteId)
      .eq('recipient_id', user.id);
    
    if (error) {
      return { success: false, message: error.message };
    }
    
    return { success: true, message: 'Invite declined.' };
  } catch (error) {
    console.error('[TeamsService] Decline invite error:', error);
    return {
      success: false,
      message: 'An error occurred while declining the invite.',
    };
  }
}

export async function updateTeam(supabase: any, teamId: string, payload: TeamSettings): Promise<UpdateTeamResult> {
  
  const { error } = await supabase
    .from('teams')
    .update({
      name: payload.name,
      logo: payload.logo,
      recruiting: payload.recruiting,
      updated_at: new Date().toISOString(),
    })
    .eq('id', teamId);
  
  if (error) {
    return { success: false, message: error.message };
  }
  
  return { success: true, message: 'Team updated successfully!' };
}

export async function removeMember(supabase: any, teamId: string, memberId: string): Promise<RemoveMemberResult> {
  try {
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, message: 'Not authenticated' };
    }
    
    // Check if user is captain
    const { data: membership } = await supabase
      .from('team_members')
      .select('role')
      .eq('team_id', teamId)
      .eq('user_id', user.id)
      .single();
    
    if (!membership || membership.role !== 'Captain') {
      return { success: false, message: 'Only captains can remove members' };
    }
    
    // Use leave_team procedure (captains can remove members)
    const { data, error } = await supabase.rpc('leave_team', {
      p_team_id: teamId,
      p_user_id: memberId,
    });
    
    if (error || !data) {
      return { success: false, message: error?.message || 'Failed to remove member' };
    }
    
    const result = data?.[0];
    return {
      success: result.success,
      message: result.message,
    };
  } catch (error) {
    console.error('[TeamsService] Remove member error:', error);
    return {
      success: false,
      message: 'An error occurred while removing the member.',
    };
  }
}

export async function deleteTeam(supabase: any, teamId: string): Promise<DeleteTeamResult> {
  
  // Verify ownership first
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, message: 'Not authenticated' };
  }
  
  const { data: membership } = await supabase
    .from('team_members')
    .select('role')
    .eq('team_id', teamId)
    .eq('user_id', user.id)
    .single();
  
  if (!membership || membership.role !== 'Captain') {
    return { success: false, message: 'Only captain can delete team' };
  }
  
  // Delete team (cascades to members and invites if DB is configured)
  const { error } = await supabase.from('teams').delete().eq('id', teamId);
  
  if (error) {
    return { success: false, message: error.message };
  }
  
  return { success: true, message: 'Team deleted successfully.' };
}