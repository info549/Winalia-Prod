export interface AvatarCategory {
  id: string;
  name: string;
  description: string;
  isPremium: boolean;
  avatars: Avatar[];
}

export interface Avatar {
  id: string;
  url: string;
  name: string;
  category: string;
  isPremium: boolean;
}

export const AVATAR_CATEGORIES: AvatarCategory[] = [
  {
    id: 'legendary',
    name: 'Legendary',
    description: 'Iconic celebrities and athletes',
    isPremium: false,
    avatars: [
      {
        id: 'drake',
        url: '/Avatars/Legendary/Drake.png',
        name: 'Drake',
        category: 'legendary',
        isPremium: false,
      },
      {
        id: 'messi',
        url: '/Avatars/Legendary/Messi.png',
        name: 'Messi',
        category: 'legendary',
        isPremium: false,
      },
      {
        id: 'eminem',
        url: '/Avatars/Legendary/Eminem.png',
        name: 'Eminem',
        category: 'legendary',
        isPremium: false,
      },
      {
        id: 'mcgregor',
        url: '/Avatars/Legendary/McGregor.png',
        name: 'McGregor',
        category: 'legendary',
        isPremium: false,
      },
      {
        id: 'neymar',
        url: '/Avatars/Legendary/Neymar.png',
        name: 'Neymar',
        category: 'legendary',
        isPremium: false,
      },
      {
        id: 'lebron',
        url: '/Avatars/Legendary/LebronJames.png',
        name: 'LeBron James',
        category: 'legendary',
        isPremium: false,
      },
      {
        id: 'holland',
        url: '/Avatars/Legendary/Holland.png',
        name: 'Holland',
        category: 'legendary',
        isPremium: false,
      },
      {
        id: 'statham',
        url: '/Avatars/Legendary/Statham.png',
        name: 'Statham',
        category: 'legendary',
        isPremium: false,
      },
    ],
  },
];

// Helper function to get all avatars
export function getAllAvatars(): Avatar[] {
  return AVATAR_CATEGORIES.flatMap((category) => category.avatars);
}

// Helper function to get avatars by category
export function getAvatarsByCategory(categoryId: string): Avatar[] {
  const category = AVATAR_CATEGORIES.find((cat) => cat.id === categoryId);
  return category?.avatars || [];
}

// Helper function to get avatar by ID
export function getAvatarById(avatarId: string): Avatar | undefined {
  return getAllAvatars().find((avatar) => avatar.id === avatarId);
}

// Helper function to get avatar by URL
export function getAvatarByUrl(url: string): Avatar | undefined {
  return getAllAvatars().find((avatar) => avatar.url === url);
}