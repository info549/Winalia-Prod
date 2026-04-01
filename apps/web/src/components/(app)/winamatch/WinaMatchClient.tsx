'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import AnimatedGradientButton from '@/components/shared/AnimatedGradientButton';
import TabSwitcher from './TabSwitcher';
import GameModeFilter from './GameModeFilter';
import LiveMatchesHeader from './LiveMatchesHeader';
import MatchesGrid from './MatchesGrid';
import FavoritesSection from './FavoritesSection';
import MyMatchesSection from './MyMatchesSection';
import FloatingCreateButton from './FloatingCreateButton';
import EmptyState from './EmptyState';
import CreateMatchModal from './CreateMatchModal';
import { Match, FavoriteMatch } from './utils';

type WinaMatchClientProps = {
  initialMatches: Match[];
  initialFavorites: FavoriteMatch[];
  userMatchIds: number[];
};

export default function WinaMatchClient({
  initialMatches,
  initialFavorites,
  userMatchIds,
}: WinaMatchClientProps) {
  const variants = useAccessibleVariants();

  // State
  const [activeTab, setActiveTab] = useState('public');
  const [matchStyle, setMatchStyle] = useState('All Styles');
  const [region, setRegion] = useState('All Regions');
  const [platform, setPlatform] = useState('All Platforms');
  const [teamSize, setTeamSize] = useState('All Sizes');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // TODO: Replace with Supabase state
  const [matches] = useState(initialMatches);
  const [favorites] = useState(initialFavorites);

  // Filter matches
  const filteredMatches = matches.filter((match) => {
    if (region !== 'All Regions' && match.region !== region) return false;
    if (platform !== 'All Platforms' && match.platform !== platform && match.platform !== 'Any') return false;
    if (teamSize !== 'All Sizes' && match.teamSize !== teamSize) return false;
    if (matchStyle !== 'All Styles' && match.type !== matchStyle) return false;
    return true;
  });

  const activeMatches = filteredMatches.filter((match) => match.status !== 'full');
  const ongoingMatches = filteredMatches.filter((match) => match.status === 'full');
  const yourMatches = matches.filter((match) => userMatchIds.includes(match.id));

  // TODO: Wire to Supabase
  const handleJoinMatch = async (id: number) => {
    console.log('Joining match:', id);
  };

  const handleCreateMatch = async (matchData: any) => {
    console.log('Creating match:', matchData);
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-6 pb-24 md:pb-0">
      {/* Create Match Button — full-width on mobile, inline on desktop */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(20)}
        className="flex flex-col gap-3"
      >
        {/* Mobile: full-width Create Match row */}
        <div className="md:hidden">
          <AnimatedGradientButton onClick={() => setShowCreateModal(true)} size="sm" className="w-full">
            <Plus className="mr-1.5 h-4 w-4" />
            Create Match
          </AnimatedGradientButton>
        </div>

        {/* Tab bar + desktop Create Match */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TabSwitcher activeTab={activeTab} onTabChange={setActiveTab} />

          <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} className="hidden md:block">
            <AnimatedGradientButton onClick={() => setShowCreateModal(true)} size="sm">
              <Plus className="mr-1 h-4 w-4" />
              Create Match
            </AnimatedGradientButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Live Matches Header with Filters */}
      <LiveMatchesHeader
        region={region}
        platform={platform}
        teamSize={teamSize}
        onRegionChange={setRegion}
        onPlatformChange={setPlatform}
        onTeamSizeChange={setTeamSize}
        onCreate={() => setShowCreateModal(true)}
      />

      {/* Game Mode Filter */}
      <GameModeFilter activeMode={matchStyle} onModeChange={setMatchStyle} />

      {/* Public Matches Section */}
      {activeTab === 'public' && (
        <div className="space-y-4">
          {activeMatches.length > 0 ? (
            <MatchesGrid matches={activeMatches} onJoin={handleJoinMatch} />
          ) : (
            <EmptyState
              icon={Search}
              title="No active matches found"
              description="Try adjusting your filters or create a new match"
              actionLabel="Create Match"
              onAction={() => setShowCreateModal(true)}
            />
          )}
        </div>
      )}

      {/* Ongoing Matches Section */}
      {activeTab === 'ongoing' && (
        <div className="space-y-4">
          {ongoingMatches.length > 0 ? (
            <MatchesGrid matches={ongoingMatches} onJoin={handleJoinMatch} />
          ) : (
            <EmptyState
              icon={Search}
              title="No ongoing matches"
              description="All matches are currently available to join"
            />
          )}
        </div>
      )}

      {/* Favorites Section */}
      {activeTab === 'favorites' && (
        <FavoritesSection favorites={favorites} onCreateMatch={() => setShowCreateModal(true)} />
      )}

      {/* My Matches Section */}
      {activeTab === 'myMatches' && (
        <MyMatchesSection matches={yourMatches} onBrowsePublic={() => setActiveTab('public')} />
      )}

      {/* Create Match Modal */}
      <CreateMatchModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateMatch}
        favoriteMatches={favorites}
      />

      {/* Floating Action Button */}
      <FloatingCreateButton onClick={() => setShowCreateModal(true)} />
    </div>
  );
}