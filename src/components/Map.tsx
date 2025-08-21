import React, { useEffect, useRef } from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10 }) => {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mapRef.current) {
      // Assume some map library is used here
      const map = new MapLibrary.Map(mapRef.current, {
        center: [latitude, longitude],
        zoom,
      });
    }
  }, [latitude, longitude, zoom]);

  return <div ref={mapRef} className="w-full h-64" aria-label="Map"></div>;
};

export default Map;
