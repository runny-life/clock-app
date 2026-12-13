import { useCallback, useEffect, useState } from 'react';
import locationAPI from '@/api/locationAPI.js';
import { getDayOfYear, getISOWeek } from '@/utils/date.js';

export function useGeoLocation() {
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const [errorLocation, setErrorLocation] = useState(null);

  const loadLocation = useCallback(() => {
    locationAPI
      .getLocation()
      .then((result) => {
        const location = result.data.location;
        const date = new Date();

        setLocation({
          countryCode: location.country?.alpha2,
          city: location.city?.name,
          code: result.data.timezone.code,
          timezone: result.data.timezone.id,
          dayWeek: date.getDay(),
          dayOfYear: getDayOfYear(date),
          weekNumber: getISOWeek(date),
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
