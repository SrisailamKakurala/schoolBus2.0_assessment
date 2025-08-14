// src/components/map/VehicleMarker.jsx
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

export default function VehicleMarker({ point }) {
  if (!point) return null;

  // Custom bus icon
  const busIcon = L.icon({
    iconUrl: '/bus.png', // place bus.png in /public
    iconSize: [40, 40],
    iconAnchor: [20, 40], // center bottom of icon
    popupAnchor: [0, -35]
  });

  return (
    <Marker position={[point.latitude, point.longitude]} icon={busIcon}>
      <Popup>
        <div>
          <strong>Bus Location</strong><br />
          Lat: {point.latitude.toFixed(6)}<br />
          Lng: {point.longitude.toFixed(6)}
        </div>
      </Popup>
    </Marker>
  );
}
