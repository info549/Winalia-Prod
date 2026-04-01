export type TeamMemberStatus = 'online' | 'away' | 'offline';

export type TeamMemberRole = 'Captain' | 'Co-Leader' | 'Member';

export type TeamMember = {
  id: number;
  username: string;
  role: TeamMemberRole;
  avatar: string;
  status: TeamMemberStatus;
  kills: number;
  wins: number;
};

export type RecentMatch = {
  id: number;
  opponent: string;
  result: 'win' | 'loss';
  score: string;
  date: string;
  earnings: number;
};

export type Team = {
  id: number;
  name: string;
  tag: string;
  logo?: string;
  rank: number;
  wins: number;
  losses: number;
  winRate: number;
  totalEarnings: number;
  members: TeamMember[];
  inviteCode: string;
  createdAt: string;
  recentMatches?: RecentMatch[];
};

export type TeamPublic = {
  id: number;
  name: string;
  tag: string;
  logo: string;
  members: number;
  rank: number;
  wins: number;
  recruiting: boolean;
};

export type TeamInvite = {
  id: string;
  teamName: string;
  invitedBy: string;
  date: string;
  teamId: number;
};

export type PendingTeam = {
  id: number;
  name: string;
  members: number;
};

export type TeamSettings = {
  recruiting: any;
  name?: string;
  logo?: string;
};

export type TeamAvatarOption = {
  src: string;
  label: string;
};

export type PlayerProfile = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  role: string;
};

export type TeamsResponse = {
  myTeam: Team | null;
  publicTeams: TeamPublic[];
  pendingInvites: TeamInvite[];
  pendingTeams: PendingTeam[];
  avatarOptions: TeamAvatarOption[];
  error?: string;
};

export type CreateTeamResult = {
  success: boolean;
  message?: string;
  teamId?: number;
};

export type InviteResult = {
  success: boolean;
  message?: string;
};

export type JoinResult = {
  success: boolean;
  message?: string;
};

export type UpdateTeamResult = {
  success: boolean;
  message?: string;
  team?: Team;
};

export type RemoveMemberResult = {
  success: boolean;
  message?: string;
};

export type DeleteTeamResult = {
  success: boolean;
  message?: string;
};