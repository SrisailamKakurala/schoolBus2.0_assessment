import { Fragment, useMemo } from 'react';
import { Polyline } from 'react-leaflet';
import { toLatLngArray } from '@/utils/mapUtils';

/**
 * Renders route with traveled (green) and remaining (blue) sections
 */
export default function RoutePolyline({ route, currentIndex }) {
  if (!route || route.length === 0) return null;

  const traveled = useMemo(
    () => toLatLngArray(route.slice(0, currentIndex + 1)),
    [route, currentIndex]
  );

  const remaining = useMemo(
    () => toLatLngArray(route.slice(currentIndex)),
    [route, currentIndex]
  );

  return (
    <Fragment>
      {/* Traveled path (green) */}
      {traveled.length > 1 && (
        <Fragment>
          <Polyline
            positions={traveled}
            pathOptions={{
              color: 'white',
              weight: 8,
              opacity: 0.8,
              lineJoin: 'round',
              lineCap: 'round',
            }}
          />
          <Polyline
            positions={traveled}
            pathOptions={{
              color: '#22c55e',
              weight: 4,
              opacity: 1,
              lineJoin: 'round',
              lineCap: 'round',
            }}
          />
        </Fragment>
      )}

      {/* Remaining path (blue) */}
      {remaining.length > 1 && (
        <Fragment>
          <Polyline
            positions={remaining}
            pathOptions={{
              color: 'white',
              weight: 8,
              opacity: 0.8,
              lineJoin: 'round',
              lineCap: 'round',
            }}
          />
          <Polyline
            positions={remaining}
            pathOptions={{
              color: '#3b82f6',
              weight: 4,
              opacity: 1,
              lineJoin: 'round',
              lineCap: 'round',
            }}
          />
        </Fragment>
      )}
    </Fragment>
  );
}