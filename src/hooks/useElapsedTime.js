import { useMemo } from 'react'

/**
 * Calculates elapsed time between first timestamp and current point.
 * @param {Array} route - Full route with timestamps
 * @param {number} currentIndex - Current vehicle index
 * @returns {string} Elapsed time formatted as mm:ss
 */
export default function useElapsedTime(route, currentIndex) {
  return useMemo(() => {
    if (!route || route.length === 0 || currentIndex < 0) return '00:00'
    
    const start = new Date(route[0].timestamp).getTime()
    const current = new Date(route[currentIndex].timestamp).getTime()
    const elapsedSec = Math.floor((current - start) / 1000)

    const minutes = String(Math.floor(elapsedSec / 60)).padStart(2, '0')
    const seconds = String(elapsedSec % 60).padStart(2, '0')

    return `${minutes}:${seconds}`
  }, [route, currentIndex])
}