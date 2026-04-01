import { useState } from 'react'

export function useDecoration() {
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateDecoration = async (decoration: string) => {
    setIsUpdating(true)
    setError(null)

    try {
      const response = await fetch('/api/profile/decoration', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ decoration }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update decoration')
      }

      return { success: true }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update decoration'
      setError(message)
      return { success: false, error: message }
    } finally {
      setIsUpdating(false)
    }
  }

  return {
    updateDecoration,
    isUpdating,
    error,
  }
}
