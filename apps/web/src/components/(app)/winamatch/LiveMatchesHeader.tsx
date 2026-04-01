'use client';

import { motion } from 'framer-motion';
import { Gamepad2, Users, Globe, Plus } from 'lucide-react';
import { useAccessibleVariants } from '@/constants/(app)/animations';
import Dropdown from './Dropdown';
import { regions, platforms, teamSizes } from './utils';

type LiveMatchesHeaderProps = {
  region: string;
  platform: string;
  teamSize: string;
  onRegionChange: (value: string) => void;
  onPlatformChange: (value: string) => void;
  onTeamSizeChange: (value: string) => void;
  onCreate?: () => void;
};

export default function LiveMatchesHeader({
  region,
  platform,
  teamSize,
  onRegionChange,
  onPlatformChange,
  onTeamSizeChange,
  onCreate,
}: LiveMatchesHeaderProps) {
  const variants = useAccessibleVariants();

  return (
    <div className="mb-2 mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-2">
        <div className="flex h-5 w-5 items-center justify-center">
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
        </div>
        <h3 className="text-sm font-bold text-gray-900 dark:text-white">Live Matches</h3>


      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants.fadeInUp(20)}
        className="flex flex-wrap items-center gap-3"
      >
        <Dropdown
          options={platforms}
          value={platform}
          onChange={onPlatformChange}
          icon={<Gamepad2 className="h-4 w-4" />}
          label="Platforms"
        />
        <Dropdown
          options={teamSizes}
          value={teamSize}
          onChange={onTeamSizeChange}
          icon={<Users className="h-4 w-4" />}
          label="Sizes"
        />
        <Dropdown
          options={regions}
          value={region}
          onChange={onRegionChange}
          icon={<Globe className="h-4 w-4" />}
          label="Regions"
        />
      </motion.div>
    </div>
  );
}
