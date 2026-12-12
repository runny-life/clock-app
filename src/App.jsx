import { useCallback, useEffect, useMemo, useState } from 'react';
import styles from './App.module.scss';
import Quote from '@/components/Quote/Quote.jsx';
import quoteAPI from '@/api/quoteAPI.js';
import locationAPI from '@/api/locationAPI.js';
import Cloc from '@/components/Clock/Cloc.jsx';
import Info from '@/components/Info/Info.jsx';
import { useNow } from '@/hooks/useNow.jsx';
import { isNight } from '@/utils/timeOfDay.js';

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const [errorLocation, setErrorLocation] = useState(null);
  const [openContent, setOpenContent] = useState(false);

  function getDayOfYear(date) {
    const utcDate = Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );
    const utcStartOfYear = Date.UTC(date.getFullYear(), 0, 1);
    const msPerDay = 24 * 60 * 60 * 1000;

    return Math.floor((utcDate - utcStartOfYear) / msPerDay) + 1;
  }
  function getISOWeek(date) {
    const target = new Date(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
    );

    // Делаем воскресенье 7-м днём вместо 0-го
    const dayNum = target.getUTCDay() || 7;

    // Сдвигаем дату на четверг текущей недели (определяет год недели по ISO)
    target.setUTCDate(target.getUTCDate() + 4 - dayNum);

    const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
    const msPerDay = 86400000;

    return Math.ceil(((target - yearStart) / msPerDay + 1) / 7);
  }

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
    });
  }, [location]);
  const formatterHour = useMemo(() => {
    if (!location) return null;

    return new Intl.DateTimeFormat('ru-RU', {
      timeZone: location.timezone,
      hour: '2-digit',
      hourCycle: 'h23',
    });
  }, [location]);
  const night = isNight(Number(formatterHour?.format(now)));

  useEffect(() => {
    loadQuote();
  }, [loadQuote]);
  useEffect(() => {
    loadLocation();
  }, [loadLocation]);
  useEffect(() => {
    if (night) {
      document.documentElement.setAttribute('data-night', night);
    }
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

        <Cloc
          location={location}
          loading={locationLoading}
          onClickRefreshButton={refreshLocation}
          error={errorLocation}
          openContent={openContent}
          onClickOpenContent={onClickOpenContent}
          formatterTime={formatterTime}
          formatterHour={formatterHour}
          now={now}
        />
      </section>
      {!locationLoading && !errorLocation && (
        <Info location={location} open={openContent} />
      )}
    </main>
  );
}

export default App;
