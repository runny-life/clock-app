import { useCallback, useEffect, useState } from 'react';
import locationAPI from '@/api/locationAPI.js';

export function useGeoLocation() {
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const [errorLocation, setErrorLocation] = useState(null);

  const loadLocation = useCallback(() => {
    locationAPI
      .getLocation()
      .then((result) => {
        const place = result.data.location;

        setLocation({
          countryCode: place.country?.alpha2,
          city: place.city?.name,
          code: result.data.timezone.code,
          timezone: result.data.timezone.id,
        });
      })
      .catch((err) => {
        setErrorLocation(err.message);
      })
      .finally(() => setLocationLoading(false));
  }, []);

  const refreshLocation = useCallback(() => {
    setLocationLoading(true);
    setErrorLocation(null);
    loadLocation();
  }, [loadLocation]);

  useEffect(() => {
    loadLocation();
  }, [loadLocation]);

  return { location, locationLoading, errorLocation, refreshLocation };
}
