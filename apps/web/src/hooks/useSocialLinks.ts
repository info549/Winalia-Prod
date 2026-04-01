import { useState } from 'react'

export function useSocialLinks() {
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchSocialLinks = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/profile/social')
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to fetch social links')
      }

      const data = await response.json()
      return { success: true, socials: data.socials }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch social links'
      setError(message)
      return { success: false, error: message, socials: [] }
    } finally {
      setIsLoading(false)
    }
  }

  const addSocialLink = async (platform: string, url: string) => {
    setIsUpdating(true)
    setError(null)

    try {
      const response = await fetch('/api/profile/social', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ platform, url }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to add social link')
      }

      const data = await response.json()
      return { success: true, social: data.social }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add social link'
      setError(message)
      return { success: false, error: message }
    } finally {
      setIsUpdating(false)
    }
  }

  const deleteSocialLink = async (id: string) => {
    setIsUpdating(true)
    setError(null)

    try {
      const response = await fetch(`/api/profile/social/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to delete social link')
      }

      return { success: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete social link'
      setError(message)
      return { success: false, error: message }
    } finally {
      setIsUpdating(false)
    }
  }

  return {
    fetchSocialLinks,
    addSocialLink,
    deleteSocialLink,
    isLoading,
    isUpdating,
    error,
  }
}
