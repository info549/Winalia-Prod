import { useState, useEffect } from 'react'
import { UserProfile } from '@/types/profile'

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true)
        const response = await fetch('/api/profile')
        
        if (!response.ok) {
          throw new Error('Failed to fetch profile')
        }
        
        const data = await response.json()
        setProfile(data.profile)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const updateProfile = async (updates: any) => {
    try {
      setLoading(true)
      const response = await fetch('/api/profile/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update profile')
      }
      
      // Refetch profile to get updated data
      const profileResponse = await fetch('/api/profile')
      if (profileResponse.ok) {
        const profileData = await profileResponse.json()
        setProfile(profileData.profile)
      }
      
      return { success: true }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      return { success: false, error: err instanceof Error ? err.message : 'An error occurred' }
    } finally {
      setLoading(false)
    }
  }

  const uploadAvatar = async (file: File) => {
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await fetch('/api/profile/avatar', {
        method: 'POST',
        body: formData,
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to upload avatar')
      }
      
      const data = await response.json()
      
      // Update profile with new avatar
      if (profile) {
        setProfile({
          ...profile as UserProfile,
          avatarUrl: data.url,
        })
      }
      
      return { success: true, url: data.url }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      return { success: false, error: err instanceof Error ? err.message : 'An error occurred' }
    } finally {
      setLoading(false)
    }
  }

  const deleteAvatar = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/profile/avatar/delete', {
        method: 'DELETE',
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to delete avatar')
      }
      
      // Update profile to remove avatar
      if (profile) {
        setProfile({
          ...profile as UserProfile,
          avatarUrl: null,
        })
      }
      
      return { success: true }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      return { success: false, error: err instanceof Error ? err.message : 'An error occurred' }
    } finally {
      setLoading(false)
    }
  }

  return {
    profile,
    loading,
    error,
    updateProfile,
    uploadAvatar,
    deleteAvatar,
    refetch: () => {
      setLoading(true)
      setError(null)
      // Trigger refetch
      fetch('/api/profile')
        .then(response => response.json())
        .then(data => setProfile(data.profile))
        .catch(err => setError(err.message))
        .finally(() => setLoading(false))
    },
  }
}
