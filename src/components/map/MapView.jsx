import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useMemo, useEffect } from 'react';
import RoutePolyline from './RoutePolyline';
import { bearingBetween } from '@/utils/mapUtils';
import 'leaflet/dist/leaflet.css';

// Custom component to handle map centering
function MapController({ center, zoom }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, zoom, { animate: true, duration: 0.5 });
    }
  }, [center, zoom, map]);
  
  return null;
}

/**
 * Create a rotated bus DivIcon with smooth CSS transitions
 */
function createRotatedBusIcon(rotationDeg = 0) {
  const size = 48;
  const html = `
    <div class="bus-marker" style="
      width: ${size}px;
      height: ${size}px;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: rotate(${rotationDeg}deg);
      transform-origin: 50% 50%;
      transition: transform 0.3s ease;
    ">
      <div style="
        width: ${size}px;
        height: ${size}px;
        background: #3b82f6;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
        border: 3px solid white;
      ">
        <div style="
          width: 24px;
          height: 24px;
          background: white;
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
          transform: translateY(-2px);
        "></div>
      </div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-bus-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

// Destination marker
const destIcon = L.divIcon({
  html: `
    <div style="
      width: 32px;
      height: 32px;
      background: #ef4444;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
      border: 3px solid white;
    ">
      <div style="
        width: 12px;
        height: 12px;
        background: white;
        border-radius: 50%;
      "></div>
    </div>
  `,
  className: 'custom-dest-icon',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

export default function MapView({ route, currentIndex, onMarkerClick }) {
  if (!route || route.length === 0) return null;

  const currentPoint = route[currentIndex] || route[0];
  const nextPoint = route[currentIndex + 1] || currentPoint;

  // Calculate bearing for rotation
  const bearing = useMemo(() => {
    if (!currentPoint || !nextPoint || currentPoint === nextPoint) return 0;
    return bearingBetween(
      currentPoint.latitude,
      currentPoint.longitude,
      nextPoint.latitude,
      nextPoint.longitude
    );
  }, [currentPoint, nextPoint]);

  const busIcon = useMemo(() => createRotatedBusIcon(bearing), [bearing]);
  
  const center = [currentPoint.latitude, currentPoint.longitude];
  const dest = route[route.length - 1];

  return (
    <div className="relative h-full w-full rounded-2xl overflow-hidden">
      <MapContainer 
        center={center} 
        zoom={15} 
        className="h-full w-full"
        zoomControl={false}
        attributionControl={false}
      >
        {/* Google Maps style tiles */}
        <TileLayer
          url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
          attribution=""
        />

        {/* Route polylines */}
        <RoutePolyline route={route} currentIndex={currentIndex} />

        {/* Bus marker */}
        <Marker 
          position={center} 
          icon={busIcon}
          eventHandlers={{
            click: onMarkerClick,
          }}
        />

        {/* Destination marker */}
        <Marker position={[dest.latitude, dest.longitude]} icon={destIcon} />

        {/* Map controller for smooth centering */}
        <MapController center={center} zoom={16} />
      </MapContainer>

      {/* Custom zoom controls */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <button
          onClick={() => {
            // This would need map instance access
          }}
          className="w-10 h-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200/50 flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <span className="text-gray-700 font-bold">+</span>
        </button>
        <button
          onClick={() => {
            // This would need map instance access
          }}
          className="w-10 h-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200/50 flex items-center justify-center hover:bg-gray-50 transition-colors"
        >
          <span className="text-gray-700 font-bold">−</span>
        </button>
      </div>

      <style jsx global>{`
        .custom-bus-icon {
          background: transparent !important;
          border: none !important;
        }
        .custom-dest-icon {
          background: transparent !important;
          border: none !important;
        }
      `}</style>
    </div>
  );
}