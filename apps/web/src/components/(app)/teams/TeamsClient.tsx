'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Shield,
  Plus,
  UserPlus,
  X,
  Clock,
  Trash2,
} from 'lucide-react';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import MyTeamSection from '@/components/(app)/teams/MyTeamSection';
import TeamCard from '@/components/(app)/teams/TeamCard';
import PendingInviteCard from '@/components/(app)/teams/PendingInviteCard';
import TeamMemberCard from '@/components/(app)/teams/TeamMemberCard';
import PlayerSearchItem from '@/components/(app)/teams/PlayerSearchItem';
import SelectedPlayerChip from '@/components/(app)/teams/SelectedPlayerChip';
import PendingTeamCard from '@/components/(app)/teams/PendingTeamCard';
import TeamsEmpty from '@/components/(app)/teams/TeamsEmpty';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import {
  fetchTeamsDataAction,
  createTeamAction,
  invitePlayersAction,
  acceptInviteAction,
  declineInviteAction,
  updateTeamAction,
  removeMemberAction,
  deleteTeamAction,
} from '@/app/(app)/teams/actions';
import type {
  Team,
  TeamPublic,
  TeamInvite,
  PendingTeam,
  TeamAvatarOption,
  PlayerProfile,
} from '@/lib/(app)/teams/types';
import { MOCK_PLAYER_PROFILES } from '@/data/mocks/playerMocks';

type TeamsClientProps = {
  initialMyTeam: Team | null;
  initialPublicTeams: TeamPublic[];
  initialPendingInvites: TeamInvite[];
  initialPendingTeams: PendingTeam[];
  initialAvatarOptions: TeamAvatarOption[];
  initialError?: string;
};

const getRoleColor = (role: string) => {
  switch (role) {
    case 'Captain':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400';
    case 'Co-Leader':
      return 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300';
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-white/60';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return 'bg-emerald-500';
    case 'away': return 'bg-amber-500';
    default: return 'bg-gray-500';
  }
};

export default function TeamsClient({
  initialMyTeam,
  initialPublicTeams,
  initialPendingInvites,
  initialPendingTeams,
  initialAvatarOptions,
  initialError,
}: TeamsClientProps) {
  const variants = useAccessibleVariants();
  const [isPending, startTransition] = useTransition();

  const [myTeam, setMyTeam] = useState<Team | null>(initialMyTeam);
  const [publicTeams, setPublicTeams] = useState<TeamPublic[]>(initialPublicTeams);
  const [pendingInvites, setPendingInvites] = useState<TeamInvite[]>(initialPendingInvites);
  const [pendingTeams, setPendingTeams] = useState<PendingTeam[]>(initialPendingTeams);
  const [avatarOptions] = useState<TeamAvatarOption[]>(initialAvatarOptions);
  const [error, setError] = useState<string | undefined>(initialError);

  const [searchQuery, setSearchQuery] = useState('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showMemberOptionsModal, setShowMemberOptionsModal] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);

  const [createTeamName, setCreateTeamName] = useState('');
  const [inviteQuery, setInviteQuery] = useState('');
  const [selectedPlayers, setSelectedPlayers] = useState<PlayerProfile[]>([]);
  const [inviteModalQuery, setInviteModalQuery] = useState('');
  const [inviteModalPlayers, setInviteModalPlayers] = useState<PlayerProfile[]>([]);
  const [inviteModalSuccess, setInviteModalSuccess] = useState(false);
  const [teamNameInput, setTeamNameInput] = useState(myTeam?.name || '');

  const filteredTeams = publicTeams.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredInviteOptions = MOCK_PLAYER_PROFILES.filter(
    (player) =>
      (player.name.toLowerCase().includes(inviteQuery.toLowerCase()) ||
        player.username.toLowerCase().includes(inviteQuery.toLowerCase())) &&
      !selectedPlayers.some((p) => p.id === player.id),
  );

  const filteredInviteModalOptions = MOCK_PLAYER_PROFILES.filter(
    (player) =>
      (player.name.toLowerCase().includes(inviteModalQuery.toLowerCase()) ||
        player.username.toLowerCase().includes(inviteModalQuery.toLowerCase())) &&
      !inviteModalPlayers.some((p) => p.id === player.id),
  );

  const handleOpenInviteModal = () => {
    setInviteModalQuery('');
    setInviteModalPlayers([]);
    setInviteModalSuccess(false);
    setShowInviteModal(true);
  };

  const handleCloseInviteModal = () => {
    setShowInviteModal(false);
    setInviteModalQuery('');
    setInviteModalPlayers([]);
    setInviteModalSuccess(false);
  };

  useEffect(() => {
    if (!inviteModalSuccess) return;
    const timeout = window.setTimeout(() => {
      handleCloseInviteModal();
    }, 1600);
    return () => window.clearTimeout(timeout);
  }, [inviteModalSuccess]);

  const handleOpenSettingsModal = () => {
    setTeamNameInput(myTeam?.name ?? '');
    setShowSettingsModal(true);
  };

  const handleSaveTeamSettings = () => {
    if (!myTeam) return;
    
    startTransition(async () => {
      const result = await updateTeamAction(myTeam.id.toString(), {
        name: teamNameInput.trim() || myTeam.name,
      });

      if (result.success) {
        setMyTeam((prev) =>
          prev
            ? {
                ...prev,
                name: teamNameInput.trim() || prev.name,
              }
            : prev,
        );
        setShowSettingsModal(false);
      }
    });
  };

  const handleRemoveMember = (memberId: number) => {
    if (!myTeam) return;

    startTransition(async () => {
      const result = await removeMemberAction(myTeam.id.toString(), memberId);

      if (result.success) {
        setMyTeam((prev) =>
          prev
            ? {
                ...prev,
                members: prev.members.filter((m) => m.id !== memberId),
              }
            : prev,
        );
      }
    });
  };

  const handleDeleteTeam = () => {
    if (!myTeam) return;

    startTransition(async () => {
      const result = await deleteTeamAction(myTeam.id.toString());

      if (result.success) {
        setMyTeam(null);
        setShowSettingsModal(false);
        setShowTeamModal(false);
      }
    });
  };

  const handleTeamAvatarChange = (src?: string) => {
    if (!myTeam) return;

    startTransition(async () => {
      const result = await updateTeamAction(myTeam.id.toString(), {
        logo: src,
      });

      if (result.success) {
        setMyTeam((prev) => (prev ? { ...prev, logo: src } : prev));
      }
    });
  };

  const handleMemberOptionsClick = (memberId: number) => {
    setSelectedMemberId(memberId);
    setShowMemberOptionsModal(true);
  };

  const handleCloseMemberOptionsModal = () => {
    setShowMemberOptionsModal(false);
    setSelectedMemberId(null);
  };

  const handlePromoteMember = () => {
    if (!selectedMemberId || !myTeam) return;
    // TODO: Implement promote member action
    handleCloseMemberOptionsModal();
  };

  const handleKickMember = () => {
    if (!selectedMemberId || !myTeam) return;
    
    startTransition(async () => {
      const result = await removeMemberAction(myTeam.id.toString(), selectedMemberId);
      
      if (result.success) {
        setMyTeam((prev) => 
          prev ? { ...prev, members: prev.members.filter(m => m.id !== selectedMemberId) } : prev
        );
        handleCloseMemberOptionsModal();
      }
    });
  };

  const handleCreateTeam = () => {
    startTransition(async () => {
      const result = await createTeamAction(
        createTeamName,
        selectedPlayers.map((p) => p.id)
      );

      if (result.success) {
        setShowCreateModal(false);
        setCreateTeamName('');
        setInviteQuery('');
        setSelectedPlayers([]);
        setPendingTeams((prev) => [
          ...prev,
          {
            id: result.teamId || Date.now(),
            name: createTeamName,
            members: Math.max(1, selectedPlayers.length + 1),
          },
        ]);
      }
    });
  };

  const handleSendInvites = () => {
    if (!myTeam || inviteModalPlayers.length === 0) return;

    startTransition(async () => {
      const result = await invitePlayersAction(
        myTeam.id.toString(),
        inviteModalPlayers.map((p) => p.id.toString())
      );

      if (result.success) {
        setInviteModalSuccess(true);
      }
    });
  };

  const handleAcceptInvite = (inviteId: string) => {
    startTransition(async () => {
      const result = await acceptInviteAction(inviteId);

      if (result.success) {
        setPendingInvites((prev) => prev.filter((inv) => inv.id !== inviteId));
      }
    });
  };

  const handleDeclineInvite = (inviteId: string) => {
    startTransition(async () => {
      const result = await declineInviteAction(inviteId);

      if (result.success) {
        setPendingInvites((prev) => prev.filter((inv) => inv.id !== inviteId));
      }
    });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(0)}
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Your Teams</h1>
          <p className="text-sm text-gray-600 dark:text-white/60">Manage your team and compete together</p>
        </div>
        
        <motion.div
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <AnimatedGradientButton size="sm" onClick={() => setShowCreateModal(true)}>
            <Plus className="mr-1 h-4 w-4" />
            Create Team
          </AnimatedGradientButton>
        </motion.div>
      </motion.div>

      {/* Browse Teams */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="space-y-6"
      >
        {pendingTeams.length > 0 && (
          <motion.div
            variants={variants.fadeInUp(2)}
            initial="hidden"
            animate="visible"
            className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-800 shadow-lg dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100"
          >
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <p className="text-sm font-semibold">Pending approval</p>
            </div>
            <motion.div
              variants={variants.staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
            >
              {pendingTeams.map((team) => (
                <motion.div key={team.id} variants={variants.fadeInUp(2)}>
                  <PendingTeamCard
                    id={team.id}
                    name={team.name}
                    members={team.members}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Search */}
        <div className="relative">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/50" />
            <input
              type="text"
              placeholder="Search teams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/50 transition-colors duration-200 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/50"
            />
          </div>
        </div>

        {/* Teams List */}
        {filteredTeams.length === 0 ? (
          <TeamsEmpty message="No teams found. Try adjusting your search." />
        ) : (
          <motion.div
            variants={variants.staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredTeams.map((team, index) => (
              <motion.div key={team.id} variants={variants.fadeInUp(index * 2)}>
                <TeamCard
                  id={team.id}
                  name={team.name}
                  tag={team.tag}
                  logo={team.logo}
                  members={team.members}
                  rank={team.rank}
                  wins={team.wins}
                  recruiting={team.recruiting}
                  onViewClick={() => setShowTeamModal(true)}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pending Invites */}
        {pendingInvites.length > 0 && (
          <motion.div variants={variants.fadeInUp(4)} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg dark:border-white/5 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]">
            <header className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-winalia-violet/10 text-winalia-violet dark:bg-winalia-violet/20">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Pending Invites</h3>
                  <p className="text-xs text-gray-600 dark:text-white/60">Teams that want you to join.</p>
                </div>
              </div>
            </header>
            <div className="space-y-3">
              {pendingInvites.map((invite) => (
                <PendingInviteCard
                  key={invite.id}
                  id={invite.id}
                  teamName={invite.teamName}
                  invitedBy={invite.invitedBy}
                  date={invite.date}
                  onAccept={() => handleAcceptInvite(invite.id)}
                  onDecline={() => handleDeclineInvite(invite.id)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* My Team Modal */}
      <AnimatePresence>
        {showTeamModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            variants={variants.fadeInUp(0)}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setShowTeamModal(false)}
          >
            <motion.div
              variants={variants.fadeInUp(2)}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                type="button"
                onClick={() => setShowTeamModal(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-lg transition-colors hover:border-gray-400 hover:bg-gray-50 dark:border-white/25 dark:bg-[#0a0c18] dark:text-white dark:hover:border-white/40 dark:hover:bg-[#0a0c18]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </motion.button>
              {myTeam ? (
                <MyTeamSection
                  myTeam={myTeam}
                  recentMatches={myTeam.recentMatches || []}
                  getRoleColor={getRoleColor}
                  getStatusColor={getStatusColor}
                  onInviteClick={handleOpenInviteModal}
                  onSettingsClick={handleOpenSettingsModal}
                  onAvatarClick={() => setShowAvatarModal(true)}
                  onMemberOptionsClick={handleMemberOptionsClick}
                />
              ) : (
                <motion.div
                  variants={variants.fadeInUp(2)}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
                >
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Team deleted</h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-white/60">Create a new team to manage settings.</p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Invite Players Modal */}
      <AnimatePresence>
        {showInviteModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            variants={variants.fadeInUp(0)}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={handleCloseInviteModal}
          >
            <motion.div
              variants={variants.fadeInUp(2)}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleCloseInviteModal}
                className="absolute right-3 top-3 z-10 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Invite players to your team</h3>
                <p className="text-sm text-gray-600 dark:text-white/60">Search and send invites with quick animations.</p>
              </div>

              {inviteModalSuccess && (
                <motion.div
                  variants={variants.fadeInUp(1)}
                  initial="hidden"
                  animate="visible"
                  className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200"
                  role="status"
                  aria-live="polite"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" aria-hidden="true" />
                  <span>Invites sent successfully.</span>
                </motion.div>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-white/80" htmlFor="invite-modal-search">
                    Search players
                  </label>
                  <div className="relative">
                    <UserPlus className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/50" />
                    <input
                      id="invite-modal-search"
                      value={inviteModalQuery}
                      onChange={(e) => setInviteModalQuery(e.target.value)}
                      placeholder="Find players by name or username"
                      className="w-full rounded-lg border border-gray-300 bg-white px-10 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/40"
                      disabled={inviteModalSuccess}
                    />
                  </div>

                  {inviteModalPlayers.length > 0 && (
                    <motion.div
                      variants={variants.staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="flex flex-wrap gap-2"
                    >
                      {inviteModalPlayers.map((player) => (
                        <SelectedPlayerChip
                          key={player.id}
                          id={player.id}
                          name={player.name}
                          username={player.username}
                          avatar={player.avatar}
                          onRemove={() =>
                            setInviteModalPlayers((prev) => prev.filter((p) => p.id !== player.id))
                          }
                          disabled={inviteModalSuccess}
                        />
                      ))}
                    </motion.div>
                  )}

                  {inviteModalQuery.trim().length > 0 && (
                    <motion.div
                      variants={variants.staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="mt-2 space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/5"
                    >
                      {filteredInviteModalOptions.length === 0 && (
                        <p className="text-xs text-gray-500 dark:text-white/60">No players found.</p>
                      )}
                      {filteredInviteModalOptions.map((player) => (
                        <motion.div key={player.id} variants={variants.fadeInUp(1)}>
                          <PlayerSearchItem
                            id={player.id}
                            name={player.name}
                            username={player.username}
                            avatar={player.avatar}
                            role={player.role}
                            onAdd={() => {
                              setInviteModalPlayers((prev) => [...prev, player]);
                              setInviteModalQuery('');
                            }}
                            disabled={inviteModalSuccess}
                          />
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCloseInviteModal}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-white/10 dark:bg-transparent dark:text-white/80 dark:hover:bg-white/5"
                    disabled={inviteModalSuccess}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSendInvites}
                    className="rounded-lg bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
                    disabled={inviteModalPlayers.length === 0 || inviteModalSuccess || isPending}
                  >
                    {inviteModalSuccess ? 'Sent' : 'Send Invites'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Team Settings Modal */}
      <AnimatePresence>
        {showSettingsModal && myTeam && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            variants={variants.fadeInUp(0)}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setShowSettingsModal(false)}
          >
            <motion.div
              variants={variants.fadeInUp(2)}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="absolute right-3 top-3 z-10 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Team Settings</h3>
                <p className="text-sm text-gray-600 dark:text-white/60">Update team name, manage members, or delete the team.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-white/80" htmlFor="team-name-input">
                    Team name
                  </label>
                  <div className="relative">
                    <input
                      id="team-name-input"
                      value={teamNameInput}
                      onChange={(e) => setTeamNameInput(e.target.value)}
                      placeholder="Enter team name"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/40"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">Team members</p>
                    <span className="text-xs text-gray-500 dark:text-white/50">{myTeam.members.length}/5 members</span>
                  </div>

                  <motion.div
                    variants={variants.staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-2"
                  >
                    {myTeam.members.map((member) => (
                      <motion.div key={member.id} variants={variants.fadeInUp(1)}>
                        <TeamMemberCard
                          id={member.id}
                          username={member.username}
                          role={member.role}
                          avatar={member.avatar}
                          onRemove={() => handleRemoveMember(member.id)}
                          showRemoveButton={true}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-800 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-100">
                  <div>
                    <p className="text-sm font-semibold">Delete team</p>
                    <p className="text-xs text-rose-700 dark:text-rose-200/80">This will remove your team and its members.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleDeleteTeam}
                    className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSettingsModal(false)}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-white/10 dark:bg-transparent dark:text-white/80 dark:hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveTeamSettings}
                    className="rounded-lg bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
                    disabled={!teamNameInput.trim() || isPending}
                  >
                    Save changes
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Team Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            variants={variants.fadeInUp(0)}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              variants={variants.fadeInUp(2)}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative w-full max-w-2xl rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="absolute right-3 top-3 z-10 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Create a Team</h3>
                <p className="text-sm text-gray-600 dark:text-white/60">Set your team name and invite players to join.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-white/80" htmlFor="team-name">
                    Team Name
                  </label>
                  <div className="relative">
                    <input
                      id="team-name"
                      value={createTeamName}
                      onChange={(e) => setCreateTeamName(e.target.value)}
                      placeholder="Enter a team name"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/40"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-white/80" htmlFor="invite-players">
                    Invite Players
                  </label>
                  <div className="relative">
                    <UserPlus className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-white/50" />
                    <input
                      id="invite-players"
                      value={inviteQuery}
                      onChange={(e) => setInviteQuery(e.target.value)}
                      placeholder="Search players by name or username"
                      className="w-full rounded-lg border border-gray-300 bg-white px-10 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-winalia-violet focus:outline-none focus:ring-1 focus:ring-winalia-violet/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-white/40"
                    />
                  </div>

                  {selectedPlayers.length > 0 && (
                    <motion.div
                      variants={variants.staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="flex flex-wrap gap-2"
                    >
                      {selectedPlayers.map((player) => (
                        <SelectedPlayerChip
                          key={player.id}
                          id={player.id}
                          name={player.name}
                          username={player.username}
                          avatar={player.avatar}
                          onRemove={() => setSelectedPlayers((prev) => prev.filter((p) => p.id !== player.id))}
                        />
                      ))}
                    </motion.div>
                  )}

                  {inviteQuery.trim().length > 0 && (
                    <motion.div
                      variants={variants.staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="mt-2 space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-white/10 dark:bg-white/5"
                    >
                      {filteredInviteOptions.length === 0 && (
                        <p className="text-xs text-gray-500 dark:text-white/60">No players found.</p>
                      )}
                      {filteredInviteOptions.map((player) => (
                        <motion.div key={player.id} variants={variants.fadeInUp(1)}>
                          <PlayerSearchItem
                            id={player.id}
                            name={player.name}
                            username={player.username}
                            avatar={player.avatar}
                            role={player.role}
                            onAdd={() => {
                              setSelectedPlayers((prev) => [...prev, player]);
                              setInviteQuery('');
                            }}
                          />
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-white/10 dark:bg-transparent dark:text-white/80 dark:hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleCreateTeam}
                    className="rounded-lg bg-gradient-to-r from-winalia-violet to-winalia-rose px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
                    disabled={!createTeamName.trim() || isPending}
                  >
                    Create Team
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Team Avatar Modal */}
      <AnimatePresence>
        {showAvatarModal && (
          <motion.div
            key="team-avatar-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
            onClick={() => setShowAvatarModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-gradient-to-br dark:from-[#131b36] dark:via-[#0a0f1f] dark:to-[#050814]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-gray-900 sm:text-lg dark:text-white">Choose team avatar</h3>
                  <p className="mt-1 text-xs text-gray-600 sm:text-sm dark:text-white/60">Pick a unique avatar or use your team initials.</p>
                </div>
                <button
                  type="button"
                  className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-200 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10"
                  onClick={() => setShowAvatarModal(false)}
                >
                  Close
                </button>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-gray-600 dark:text-white/70">
                <button
                  type="button"
                  className="rounded-full border border-gray-300 px-3 py-1 font-semibold hover:border-gray-400 dark:border-white/20 dark:hover:border-white/40"
                  onClick={() => {
                    handleTeamAvatarChange(undefined);
                    setShowAvatarModal(false);
                  }}
                >
                  Use initials
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {avatarOptions.map((option) => {
                  const isActive = myTeam?.logo === option.src;
                  return (
                    <button
                      key={option.src}
                      type="button"
                      onClick={() => {
                        handleTeamAvatarChange(option.src);
                        setShowAvatarModal(false);
                      }}
                      className={`group rounded-2xl border p-2 transition hover:-translate-y-1 hover:border-gray-400 dark:hover:border-white/40 ${
                        isActive ? 'border-winalia-rose/70 shadow-[0_10px_30px_rgba(211,66,131,0.3)]' : 'border-gray-200 dark:border-white/10'
                      }`}
                    >
                      <div className="relative h-24 w-full overflow-hidden rounded-xl">
                        <Image src={option.src} alt={option.label} fill className="object-cover" />
                      </div>
                      <p className="mt-2 text-center text-xs font-medium text-gray-600 group-hover:text-gray-900 dark:text-white/70 dark:group-hover:text-white">Select</p>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Member Options Modal */}
      <AnimatePresence>
        {showMemberOptionsModal && selectedMemberId && myTeam && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            variants={variants.fadeInUp(0)}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={handleCloseMemberOptionsModal}
          >
            <motion.div
              variants={variants.fadeInUp(2)}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0d111f] dark:to-[#080c18]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleCloseMemberOptionsModal}
                className="absolute right-3 top-3 z-10 rounded-full bg-gray-200 p-2 text-gray-700 hover:bg-gray-300 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Member Options</h3>
                <p className="text-sm text-gray-600 dark:text-white/60">
                  Manage {myTeam.members.find(m => m.id === selectedMemberId)?.username || 'member'}
                </p>
              </div>

              <div className="space-y-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePromoteMember}
                  className="flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-left transition-colors hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">Promote to Co-Leader</p>
                    <p className="text-xs text-gray-600 dark:text-white/60">Give this member elevated permissions</p>
                  </div>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleKickMember}
                  disabled={isPending}
                  className="flex w-full items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-left transition-colors hover:bg-rose-100 disabled:opacity-50 disabled:cursor-not-allowed dark:border-rose-500/30 dark:bg-rose-500/10 dark:hover:bg-rose-500/20"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/20 text-rose-600 dark:bg-rose-500/30 dark:text-rose-400">
                    <Trash2 className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-rose-800 dark:text-rose-200">Remove from Team</p>
                    <p className="text-xs text-rose-700 dark:text-rose-300/80">This member will be kicked from the team</p>
                  </div>
                </motion.button>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleCloseMemberOptionsModal}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-white/10 dark:bg-transparent dark:text-white/80 dark:hover:bg-white/5"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}