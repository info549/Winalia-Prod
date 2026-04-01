import { useState, useEffect, useCallback } from 'react';
import type { UserProfile, UpdateProfilePayload } from '@/types/profile';
import { fetchUserProfile, updateUserProfile } from '@/lib/(app)/profile/api';

interface UseProfileOptions {
  userId: string | null;
  initialData?: UserProfile;
}

interface UseProfileReturn {
  data: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
  isUpdating: boolean;
}

export function useProfile({ userId, initialData }: UseProfileOptions): UseProfileReturn {
  const [data, setData] = useState<UserProfile | null>(initialData || null);
  const [isLoading, setIsLoading] = useState(!initialData);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!userId) {
      setError('User ID is required');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const profile = await fetchUserProfile({ userId });
      setData(profile);
    } catch (err: any) {
      setError(err.message || 'Failed to load profile');
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  const updateProfileData = useCallback(
    async (payload: UpdateProfilePayload) => {
      if (!userId) {
        throw new Error('User ID is required');
      }

      setIsUpdating(true);
      setError(null);

      try {
        // Optimistic update
        if (data) {
          setData({ ...data, ...payload });
        }

        const updatedProfile = await updateUserProfile({ userId, payload });
        setData(updatedProfile);
      } catch (err: any) {
        // Revert optimistic update on error
        setError(err.message || 'Failed to update profile');
        // Refetch to get the correct state
        await fetchData();
        throw err;
      } finally {
        setIsUpdating(false);
      }
    },
    [userId, data, fetchData]
  );

  useEffect(() => {
    if (!initialData) {
      fetchData();
    }
  }, [fetchData, initialData]);

  // Reset when userId changes
  useEffect(() => {
    if (initialData) {
      setData(initialData);
      setIsLoading(false);
    } else {
      setData(null);
      setIsLoading(true);
      fetchData();
    }
  }, [userId, initialData, fetchData]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
    updateProfile: updateProfileData,
    isUpdating,
  };
}