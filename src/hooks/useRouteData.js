import { useEffect, useState } from 'react'
import { fetchRouteData } from '@/services/routeService'

/**
 * Custom hook to fetch and manage route data.
 * @returns {Object} { route, loading, error }
 */
export default function useRouteData() {
  const [route, setRoute] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    // Route from Osmania University to Charminar
    const start = { lat: 17.4065, lng: 78.5291 }
    const end   = { lat: 17.3616, lng: 78.4747 }

    async function loadData() {
      setLoading(true)
      try {
        const data = await fetchRouteData(start, end)
        if (isMounted) {
          setRoute(data)
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to load route data')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  return { route, loading, error }
}