
/**
 * Fetches road-following route data from OpenRouteService API
 * @param {Object} start - { lat, lng }
 * @param {Object} end - { lat, lng }
 * @returns {Promise<Array>} Array of { latitude, longitude }
 */
export async function fetchRouteData(start, end) {
  const apiKey = import.meta.env.VITE_API_KEY
  const url = `https://api.openrouteservice.org/v2/directions/driving-car?api_key=${apiKey}&start=${start.lng},${start.lat}&end=${end.lng},${end.lat}&geometry_simplify=false`

  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Failed to fetch route: ${response.status} ${response.statusText}`)
    }

    const json = await response.json()
    const coords = json.features[0].geometry.coordinates // [[lng, lat], ...]

    // Convert to your app's format with timestamps
    return coords.map(([lng, lat], index) => ({
      latitude: lat,
      longitude: lng,
      timestamp: new Date(Date.now() + index * 5000).toISOString() // 5 second intervals
    }))
  } catch (err) {
    console.error('Error fetching road route:', err)
    throw err
  }
}