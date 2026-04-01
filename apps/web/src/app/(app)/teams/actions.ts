'use server';

import {
  getTeamsData,
  createTeam,
  invitePlayers,
  acceptInvite,
  declineInvite,
  updateTeam,
  removeMember,
  deleteTeam,
} from '@/lib/(app)/teams/service';
import type {
  TeamsResponse,
  CreateTeamResult,
  InviteResult,
  JoinResult,
  UpdateTeamResult,
  RemoveMemberResult,
  DeleteTeamResult,
  TeamSettings,
} from '@/lib/(app)/teams/types';

/**
 * Server action to fetch teams data.
 * TODO: Add authentication check when Supabase is integrated
 */
export async function fetchTeamsDataAction(): Promise<TeamsResponse> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { myTeam: null, publicTeams: [], pendingInvites: [], pendingTeams: [], avatarOptions: [], error: 'Not authenticated' };
    // }

    const response = await getTeamsData();
    return response;
  } catch (error) {
    console.error('Error in fetchTeamsDataAction:', error);
    return {
      myTeam: null,
      publicTeams: [],
      pendingInvites: [],
      pendingTeams: [],
      avatarOptions: [],
      error: 'Failed to fetch teams data. Please try again.',
    };
  }
}

/**
 * Server action to create a new team.
 * TODO: Add authentication check and user ID when Supabase is integrated
 */
export async function createTeamAction(name: string, memberIds: number[]): Promise<CreateTeamResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    if (!name || name.trim() === '') {
      return { success: false, message: 'Team name is required.' };
    }

    const result = await createTeam(name, memberIds);
    return result;
  } catch (error) {
    console.error('Error in createTeamAction:', error);
    return {
      success: false,
      message: 'An error occurred while creating the team. Please try again.',
    };
  }
}

/**
 * Server action to invite players to a team.
 * TODO: Add authentication check and user ID when Supabase is integrated
 */
export async function invitePlayersAction(teamId: string, playerIds: string[]): Promise<InviteResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    if (!playerIds || playerIds.length === 0) {
      return { success: false, message: 'Please select at least one player to invite.' };
    }

    const result = await invitePlayers(teamId, playerIds);
    return result;
  } catch (error) {
    console.error('Error in invitePlayersAction:', error);
    return {
      success: false,
      message: 'An error occurred while sending invites. Please try again.',
    };
  }
}

/**
 * Server action to accept a team invitation.
 * TODO: Add authentication check and user ID when Supabase is integrated
 */
export async function acceptInviteAction(inviteId: string): Promise<JoinResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    const result = await acceptInvite(inviteId);
    return result;
  } catch (error) {
    console.error('Error in acceptInviteAction:', error);
    return {
      success: false,
      message: 'An error occurred while accepting the invite. Please try again.',
    };
  }
}

/**
 * Server action to decline a team invitation.
 * TODO: Add authentication check when Supabase is integrated
 */
export async function declineInviteAction(inviteId: string): Promise<JoinResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    const result = await declineInvite(inviteId);
    return result;
  } catch (error) {
    console.error('Error in declineInviteAction:', error);
    return {
      success: false,
      message: 'An error occurred while declining the invite.',
    };
  }
}

/**
 * Server action to update team settings.
 * TODO: Add authentication check and permission validation when Supabase is integrated
 */
export async function updateTeamAction(teamId: string, payload: TeamSettings): Promise<UpdateTeamResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    const result = await updateTeam(teamId, payload);
    return result;
  } catch (error) {
    console.error('Error in updateTeamAction:', error);
    return {
      success: false,
      message: 'An error occurred while updating the team.',
    };
  }
}

/**
 * Server action to remove a member from a team.
 * TODO: Add authentication check and permission validation when Supabase is integrated
 */
export async function removeMemberAction(teamId: string, memberId: number): Promise<RemoveMemberResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    const result = await removeMember(teamId, memberId);
    return result;
  } catch (error) {
    console.error('Error in removeMemberAction:', error);
    return {
      success: false,
      message: 'An error occurred while removing the member.',
    };
  }
}

/**
 * Server action to delete a team.
 * TODO: Add authentication check and permission validation when Supabase is integrated
 */
export async function deleteTeamAction(teamId: string): Promise<DeleteTeamResult> {
  try {
    // TODO: Add auth check
    // const supabase = createClient();
    // const { data: { user } } = await supabase.auth.getUser();
    // if (!user) {
    //   return { success: false, message: 'Not authenticated' };
    // }

    const result = await deleteTeam(teamId);
    return result;
  } catch (error) {
    console.error('Error in deleteTeamAction:', error);
    return {
      success: false,
      message: 'An error occurred while deleting the team.',
    };
  }
}