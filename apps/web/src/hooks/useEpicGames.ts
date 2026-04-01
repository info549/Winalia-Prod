import { useState } from 'react'

export function useEpicGames() {
  const [isUpdating, setIsUpdating] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateEpicUsername = async (epicUsername: string) => {
    setIsUpdating(true)
    setError(null)

    try {
      const response = await fetch('/api/profile/epic', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ epicUsername }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update Epic Games username')
      }

      const data = await response.json()
      return { success: true, epicUsername: data.epicUsername, verified: data.verified }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update Epic Games username'
      setError(message)
      return { success: false, error: message }
    } finally {
      setIsUpdating(false)
    }
  }

  const verifyEpicAccount = async (epicUsername: string, verificationCode: string) => {
    setIsVerifying(true)
    setError(null)

    try {
      const response = await fetch('/api/profile/epic/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ epicUsername, verificationCode }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to verify Epic Games account')
      }

      const data = await response.json()
      return { success: true, verified: data.verified }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to verify Epic Games account'
      setError(message)
      return { success: false, error: message }
    } finally {
      setIsVerifying(false)
    }
  }

  const unlinkEpicAccount = async () => {
    setIsUpdating(true)
    setError(null)

    try {
      const response = await fetch('/api/profile/epic', {
        method: 'DELETE',
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to unlink Epic Games account')
      }

      return { success: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to unlink Epic Games account'
      setError(message)
      return { success: false, error: message }
    } finally {
      setIsUpdating(false)
    }
  }

  return {
    updateEpicUsername,
    verifyEpicAccount,
    unlinkEpicAccount,
    isUpdating,
    isVerifying,
    error,
  }
}
