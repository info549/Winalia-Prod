import { useState } from 'react'

export function useNameColor() {
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateNameColor = async (nameColor: string) => {
    setIsUpdating(true)
    setError(null)

    try {
      const response = await fetch('/api/profile/color', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nameColor }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update name color')
      }

      return { success: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update name color'
      setError(message)
      return { success: false, error: message }
    } finally {
      setIsUpdating(false)
    }
  }

  return {
    updateNameColor,
    isUpdating,
    error,
  }
}
