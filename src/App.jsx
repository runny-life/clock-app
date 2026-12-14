import { useEffect, useState } from 'react';
import styles from './App.module.scss';
import Quote from '@/components/Quote/Quote.jsx';
import Clock from '@/components/Clock/Clock.jsx';
import Info from '@/components/Info/Info.jsx';
import { useNow } from '@/hooks/useNow.js';
import { isNight } from '@/utils/timeOfDay.js';
import { useQuote } from '@/hooks/useQuote.js';
import { useGeoLocation } from '@/hooks/useGeoLocation.js';
import { DateTime } from 'luxon';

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
  const hour = dt ? dt.hour : null;
  const night = isNight(hour);
  const time = dt ? dt.toFormat('HH:mm') : null;
  const weekDay = dt ? dt.weekday : null;
  const dayOfYear = dt ? dt.ordinal : null;
  const weekNumber = dt ? dt.weekNumber : null;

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
          weekDay={weekDay}
          dayOfYear={dayOfYear}
          weekNumber={weekNumber}
        />
      )}
    </main>
  );
}

export default App;
