import { useCallback, useEffect, useMemo, useState } from 'react';
import styles from './App.module.scss';
import Quote from '@/components/Quote/Quote.jsx';
import quoteAPI from '@/api/quoteAPI.js';
import locationAPI from '@/api/locationAPI.js';
import Clock from '@/components/Clock/Clock.jsx';
import Info from '@/components/Info/Info.jsx';
import { useNow } from '@/hooks/useNow.js';
import { getDayOfYear, getISOWeek } from '@/utils/date.js';
import { isNight } from '@/utils/timeOfDay.js';

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const [errorLocation, setErrorLocation] = useState(null);
  const [openContent, setOpenContent] = useState(false);

  const loadQuote = useCallback(() => {
    quoteAPI
      .getQuote()
      .then((data) => setQuote(data[0]))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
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

  const refreshQuote = useCallback(() => {
    setLoading(true);
    setError(null);
    loadQuote();
  }, [loadQuote]);
  const refreshLocation = useCallback(() => {
    setLocationLoading(true);
    setErrorLocation(null);
    loadLocation();
  }, [loadLocation]);

  const onClickOpenContent = () => setOpenContent(!openContent);

  const now = useNow();
  const formatterTime = useMemo(() => {
    if (!location) return null;

    return new Intl.DateTimeFormat(navigator.language, {
      timeZone: location.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
  }, [location]);
  const formatterHour = useMemo(() => {
    if (!location) return null;

    return new Intl.DateTimeFormat('en-GB', {
      timeZone: location.timezone,
      hour: '2-digit',
      hourCycle: 'h23',
    });
  }, [location]);

  const hour = formatterHour ? Number(formatterHour.format(now)) : null;
  const night = isNight(hour);

  useEffect(() => {
    loadQuote();
  }, [loadQuote]);
  useEffect(() => {
    loadLocation();
  }, [loadLocation]);
  useEffect(() => {
    document.documentElement.setAttribute('data-night', night);
  }, [night]);

  return (
    <main className={styles.main}>
      <section className={styles.time}>
        <Quote
          quote={quote}
          onClickRefreshButton={refreshQuote}
          loading={loading}
          error={error}
          contentOpen={openContent}
        />

        <Clock
          location={location}
          loading={locationLoading}
          onClickRefreshButton={refreshLocation}
          error={errorLocation}
          openContent={openContent}
          onClickOpenContent={onClickOpenContent}
          formatterTime={formatterTime}
          now={now}
          hour={hour}
          night={night}
        />
      </section>
      {!locationLoading && !errorLocation && (
        <Info location={location} open={openContent} />
      )}
    </main>
  );
}

export default App;
