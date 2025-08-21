import { useState, useEffect } from 'react';

type GeolocationState = {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
};

export const useGeolocation = (): GeolocationState => {
  const [location, setLocation] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setLocation({ ...location, error: 'Geolocation not supported' });
      return;
    }

    const handleSuccess = ({ coords }: GeolocationPosition) => {
      setLocation({
        latitude: coords.latitude,
        longitude: coords.longitude,
        error: null,
      });
    };

    const handleError = (error: GeolocationPositionError) => {
      setLocation({ ...location, error: error.message });
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  return location;
};