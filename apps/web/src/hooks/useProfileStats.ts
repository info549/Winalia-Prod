import { useState, useEffect } from 'react'

export function useProfileStats(userId: string, includeHistory = false, limit = 20) {
  const [stats, setStats] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) return

    async function fetchStats() {
      try {
        setLoading(true)
        const params = new URLSearchParams()
        if (includeHistory) {
          params.append('include', 'history')
          params.append('limit', limit.toString())
        }
        
        const response = await fetch(`/api/profile/${userId}/stats?${params}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch profile stats')
        }
        
        const data = await response.json()
        setStats(data.stats)
        if (data.history) {
          setHistory(data.history)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [userId, includeHistory, limit])

  return {
    stats,
    history,
    loading,
    error,
  }
}
