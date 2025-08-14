import { useState, useRef, useCallback, useEffect } from 'react';
import { haversineDistance } from '@/utils/mapUtils';

/**
 * Custom hook to control vehicle simulation with adjustable speed.
 * @param {Array} route - Array of { latitude, longitude }
 * @param {number} baseSpeedKmh - Base speed in km/h
 */
export default function useVehicleSimulation(route, baseSpeedKmh = 30) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const intervalRef = useRef(null);
  const indexRef = useRef(0);

  const routeLength = route?.length || 0;

  // Update ref when currentIndex changes
  useEffect(() => {
    indexRef.current = currentIndex;
  }, [currentIndex]);

  const moveNext = useCallback(() => {
    const index = indexRef.current;
    
    if (!route || index >= route.length - 1) {
      setIsPlaying(false);
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const curr = route[index];
    const next = route[index + 1];
    
    if (!curr || !next) return;

    const dist = haversineDistance(
      curr.latitude,
      curr.longitude,
      next.latitude,
      next.longitude
    );

    // Calculate time based on current speed
    const currentSpeedKmh = baseSpeedKmh * speedMultiplier;
    const targetSpeedMs = (currentSpeedKmh * 1000) / 3600;
    const timeForSegment = Math.max(50, (dist / targetSpeedMs) * 1000); // Min 50ms

    // Update index
    const newIndex = index + 1;
    indexRef.current = newIndex;
    setCurrentIndex(newIndex);

    // Schedule next move
    intervalRef.current = setTimeout(moveNext, timeForSegment);
  }, [route, baseSpeedKmh, speedMultiplier]);

  const start = useCallback(() => {
    if (routeLength === 0 || currentIndex >= routeLength - 1) return;

    setIsPlaying(true);
    moveNext();
  }, [routeLength, currentIndex, moveNext]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    pause();
    setCurrentIndex(0);
    indexRef.current = 0;
  }, [pause]);

  // Restart simulation when speed changes (if currently playing)
  useEffect(() => {
    if (isPlaying && intervalRef.current) {
      clearTimeout(intervalRef.current);
      intervalRef.current = setTimeout(moveNext, 100);
    }
  }, [speedMultiplier, isPlaying, moveNext]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, []);

  return {
    currentIndex,
    isPlaying,
    speedMultiplier,
    setSpeedMultiplier,
    currentSpeedKmh: baseSpeedKmh * speedMultiplier,
    start,
    pause,
    reset
  };
}