import Image from 'next/image';
import React from 'react';

// Filter options
export const regions = ['All Regions', 'EU', 'NAC', 'NAW', 'NAE'];
export const platforms = ['All Platforms', 'PC', 'Console', 'Mobile'];
export const teamSizes = ['All Sizes', '1v1', '2v2', '3v3', '4v4'];
export const matchStyles = [
  'All Styles',
  'Realistic',
  'Boxfight',
  'Zone Wars',
  'Piece Control',
  'Build Fight',
  'ZB Realistic',
  'ZB Boxfight',
  'Kill Race'
];
export const lootTypes = ['Havoc Shotgun', 'Sentinel Shotgun', 'Boxfight Loot'];
export const teamOptions = ['Solo', 'Ahmed Team', 'Alpha Squad', 'Control Freaks', 'Solo Queue'];
export const coverTeammatesOptions = ['No', 'Yes'];
export const firstToOptions = [1, 2, 3, 4, 5];

// Match type colors and image paths
export const getMatchTypeStyle = (type: string) => {
  switch (type.toLowerCase()) {
    case 'zone wars':
      return { image: '/Zone Wars.png', bgColor: 'bg-blue-500/10', textColor: 'text-blue-400' };
    case 'realistic':
      return { image: '/Realistic.png', bgColor: 'bg-emerald-500/10', textColor: 'text-emerald-400' };
    case 'zb realistic':
      return { image: '/Realistic Zero Build.png', bgColor: 'bg-emerald-500/10', textColor: 'text-emerald-400' };
    case 'box fight':
    case 'boxfight':
      return { image: '/Boxfight.png', bgColor: 'bg-orange-500/10', textColor: 'text-orange-400' };
    case 'zb boxfight':
      return { image: '/Boxfight Zero Build.png', bgColor: 'bg-orange-500/10', textColor: 'text-orange-400' };
    case 'build fight':
      return { image: '/Build Fight.png', bgColor: 'bg-purple-500/10', textColor: 'text-purple-400' };
    case 'piece control':
      return { image: '/Piece Control.png', bgColor: 'bg-indigo-500/10', textColor: 'text-indigo-400' };
    case 'kill race':
      return { image: '/Kill Race.png', bgColor: 'bg-red-500/10', textColor: 'text-red-400' };
    default:
      return { image: null, bgColor: 'bg-winalia-violet/10', textColor: 'text-winalia-violet' };
  }
};

// Format time from seconds to mm:ss or hh:mm:ss
export const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  return `${mins}m`;
};

// Coin Icon Component
export const CoinIcon = ({ size = 20 }: { size?: number }) =>
  React.createElement(Image, {
    src: '/Icons & Currencies/PNG/W-Coins-icon.png',
    alt: 'W-Coins',
    width: size,
    height: size,
    style: { width: size, height: size, minWidth: size, minHeight: size },
    className: 'inline-block flex-shrink-0 object-contain',
    unoptimized: true,
  });

// Match type
export interface Match {
  id: number;
  type: string;
  region: string;
  teamSize: string;
  firstTo: string;
  platform: string;
  entryFee: number;
  prize: number;
  timeLeft: number;
  playersJoined: number;
  maxPlayers: number;
  host: string;
  status: string;
}

// Favorite match type
export interface FavoriteMatch {
  id: string;
  name: string;
  gameMode: string;
  teamSize: string;
  region: string;
  firstTo: string;
  platform: string;
  entryAmount: number;
  prize: number;
}
