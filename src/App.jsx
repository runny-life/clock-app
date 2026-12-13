import { useEffect, useMemo, useState } from 'react';
import styles from './App.module.scss';
import Quote from '@/components/Quote/Quote.jsx';
import Clock from '@/components/Clock/Clock.jsx';
import Info from '@/components/Info/Info.jsx';
import { useNow } from '@/hooks/useNow.jsx';
import { isNight } from '@/utils/timeOfDay.js';
import { useQuote } from '@/hooks/useQuote.jsx';
import { useGeoLocation } from '@/hooks/useGeoLocation.jsx';

function App() {
  const { quote, error, loading, refreshQuote } = useQuote();
  const { location, locationLoading, errorLocation, refreshLocation } =
    useGeoLocation();
  const [openContent, setOpenContent] = useState(false);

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
