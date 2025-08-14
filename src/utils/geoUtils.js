import { getDistance } from 'geolib'

/**
 * Calculate speed between two GPS points
 * @param {Object} prevPoint - Previous point with latitude, longitude, timestamp
 * @param {Object} currentPoint - Current point with latitude, longitude, timestamp
 * @returns {number} Speed in km/h
 */
export function calculateSpeed(prevPoint, currentPoint) {
  if (!prevPoint || !currentPoint) return 0

  try {
    const distMeters = getDistance(
      { lat: prevPoint.latitude, lon: prevPoint.longitude },
      { lat: currentPoint.latitude, lon: currentPoint.longitude }
    )
    
    const timeSeconds = (new Date(currentPoint.timestamp) - new Date(prevPoint.timestamp)) / 1000
    
    if (timeSeconds <= 0) return 0
    
    // Convert m/s to km/h
    return (distMeters / timeSeconds) * 3.6
  } catch (error) {
    console.warn('Error calculating speed:', error)
    return 0
  }
}

/**
 * Estimate ETA to destination
 * @param {number} currentIndex - Current position in route
 * @param {Array} route - Complete route array
 * @param {number} speedKmh - Current speed in km/h
 * @returns {number} ETA in seconds
 */
export function estimateETA(currentIndex, route, speedKmh) {
  if (!route || currentIndex >= route.length - 1) return 0

  try {
    const remainingDistance = route
      .slice(currentIndex)
      .reduce((sum, point, i, arr) => {
        if (i === 0) return sum
        return sum + getDistance(
          { lat: arr[i-1].latitude, lon: arr[i-1].longitude },
          { lat: point.latitude, lon: point.longitude }
        )
      }, 0)
    
    return speedKmh > 0 ? remainingDistance / (speedKmh * 1000 / 3600) : 0
  } catch (error) {
    console.warn('Error calculating ETA:', error)
    return 0
  }
}

/**
 * Calculate total route distance
 * @param {Array} route - Array of route points
 * @returns {number} Total distance in meters
 */
export function calculateTotalDistance(route) {
  if (!Array.isArray(route) || route.length < 2) return 0

  try {
    return route.reduce((total, point, index) => {
      if (index === 0) return total
      const prev = route[index - 1]
      return total + getDistance(
        { lat: prev.latitude, lon: prev.longitude },
        { lat: point.latitude, lon: point.longitude }
      )
    }, 0)
  } catch (error) {
    console.warn('Error calculating total distance:', error)
    return 0
  }
}