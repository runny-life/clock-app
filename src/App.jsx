import { useEffect, useState } from 'react';
import { DateTime } from 'luxon';
import styles from './App.module.scss';
import Quote from '@/components/Quote/Quote.jsx';
import Clock from '@/components/Clock/Clock.jsx';
import Info from '@/components/Info/Info.jsx';
import { useNow } from '@/hooks/useNow.js';
import { useQuote } from '@/hooks/useQuote.js';
import { useGeoLocation } from '@/hooks/useGeoLocation.js';
import { isNight } from '@/utils/timeOfDay.js';

function App() {
  const { quote, error, loading, refreshQuote } = useQuote();
  const { location, locationLoading, errorLocation, refreshLocation } =
    useGeoLocation();
  const [openContent, setOpenContent] = useState(false);

  const onClickOpenContent = () => setOpenContent(!openContent);

  const now = useNow();
  const dt = location
    ? DateTime.fromMillis(now, { zone: location.timezone })
    : null;

  const hour = dt?.hour ?? null;
  const night = isNight(hour);
  const time = dt?.toFormat('HH:mm');
  const dayOfWeek = dt?.weekday;
  const dayOfYear = dt?.ordinal;
  const weekNumber = dt?.weekNumber;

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
          hour={hour}
          night={night}
          time={time}
        />
      </section>
      {!locationLoading && !errorLocation && (
        <Info
          location={location}
          open={openContent}
          dayOfWeek={dayOfWeek}
          dayOfYear={dayOfYear}
          weekNumber={weekNumber}
        />
      )}
    </main>
  );
}

export default App;
