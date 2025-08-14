import { useState, useEffect } from "react";
import MapView from "@/components/map/MapView";
import Controls from "@/components/Controls";
import InfoCard from "@/components/ui/InfoCard";
import ProgressBar from "@/components/ui/ProgressBar";
import useRouteData from "@/hooks/useRouteData";
import useVehicleSimulation from "@/hooks/useVehicleSimulation";
import useElapsedTime from "@/hooks/useElapsedTime";
import { calculateSpeed, estimateETA } from "@/utils/geoUtils";
import { formatTimestamp } from "@/utils/timeUtils";

export default function Home() {
  const { route, loading, error } = useRouteData();
  const { 
    isPlaying, 
    currentIndex, 
    speedMultiplier,
    setSpeedMultiplier,
    currentSpeedKmh,
    start, 
    pause, 
    reset 
  } = useVehicleSimulation(route, 30); // 30 km/h base speed
  
  const elapsedTime = useElapsedTime(route, currentIndex);
  const [showInfo, setShowInfo] = useState(false);

  // Get current point data
  const currentPoint = route[currentIndex];
  const prevPoint = route[currentIndex - 1];
  
  // Calculate metrics
  const calculatedSpeed = calculateSpeed(prevPoint, currentPoint);
  const displaySpeed = currentSpeedKmh; // Use simulation speed for consistency
  const eta = estimateETA(currentIndex, route, displaySpeed);
  const progress = route.length > 0 ? ((currentIndex + 1) / route.length) * 100 : 0;
  const isComplete = currentIndex >= route.length - 1;

  // Handle errors
  useEffect(() => {
    if (error) {
      console.error('Route loading error:', error);
    }
  }, [error]);

  // Loading state
  if (loading) {
    return (
      <div className="h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Loading Route Data</h2>
          <p className="text-gray-600">Preparing your journey from Osmania University to Charminar...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Unable to Load Route</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="h-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="lg:mb-4 mb-2 text-center">
          <h1 className="text-3xl font-bold text-gray-800 lg:mb-2 mb-1">
            SchoolBus 2.0 Tracker
          </h1>
          <p className="text-gray-600">
            Live vehicle simulation • Osmania University → Charminar • Speed: {speedMultiplier}x
          </p>
        </div>

        {/* Map Container */}
        <div className="relative lg:h-[calc(100%-120px)] md:h-[calc(100%-100px)] h-[calc(100%-80px)] bg-white rounded-2xl shadow-xl overflow-hidden">
          <MapView 
            route={route} 
            currentIndex={currentIndex}
            onMarkerClick={() => setShowInfo(!showInfo)}
          />

          {/* Progress Bar */}
          <ProgressBar 
            progress={progress}
            currentIndex={currentIndex}
            totalPoints={route.length}
          />

          {/* Info Card */}
          {showInfo && currentPoint && (
            <div className="absolute top-20 left-6 z-[1000]">
              <InfoCard
                lat={currentPoint.latitude}
                lng={currentPoint.longitude}
                elapsedTime={elapsedTime}
                timestamp={formatTimestamp(currentPoint.timestamp)}
                speed={displaySpeed.toFixed(1)}
                eta={eta / 60} // Convert to minutes
                onClose={() => setShowInfo(false)}
                address="📍 En route to Charminar"
              />
            </div>
          )}

          {/* Controls */}
          <Controls
            isPlaying={isPlaying}
            onPlay={start}
            onPause={pause}
            onReset={reset}
            speedMultiplier={speedMultiplier}
            onSpeedChange={setSpeedMultiplier}
            disabled={isComplete}
          />

          {/* Completion Message */}
          {isComplete && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[1000]">
              <div className="bg-green-600 text-white rounded-2xl shadow-2xl p-6 text-center min-w-[300px]">
                <div className="text-4xl mb-3">🎉</div>
                <h3 className="text-xl font-bold mb-2">Journey Complete!</h3>
                <p className="text-green-100 mb-4">
                  Successfully reached Charminar
                </p>
                <button
                  onClick={reset}
                  className="px-6 py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-colors"
                >
                  Start New Journey
                </button>
              </div>
            </div>
          )}

          {/* Stats overlay */}
          <div className="absolute lg:bottom-16 md:bottom-20 bottom-24 lg:right-6 md:right-4 right-2 z-[1000]">
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-4 lg:min-w-[200px] md:min-w-[100px]">
              <h3 className="font-semibold text-gray-800 mb-3 text-center">Live Stats</h3>
              <div className="grid lg:grid-cols-2 gap-3 text-center">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Speed</p>
                  <p className="text-lg font-bold text-blue-600">{displaySpeed.toFixed(1)}</p>
                  <p className="text-xs text-gray-500">km/h</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Time</p>
                  <p className="text-lg font-bold text-green-600">{elapsedTime}</p>
                  <p className="text-xs text-gray-500">elapsed</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Progress</p>
                  <p className="text-lg font-bold text-purple-600">{Math.round(progress)}%</p>
                  <p className="text-xs text-gray-500">complete</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Multiplier</p>
                  <p className="text-lg font-bold text-orange-600">{speedMultiplier}x</p>
                  <p className="text-xs text-gray-500">speed</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}