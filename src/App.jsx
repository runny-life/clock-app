import { useCallback, useEffect, useState } from 'react';
import styles from './App.module.scss';
import Quote from '@/components/Quote/Quote.jsx';
import quoteAPI from '@/api/quoteAPI.js';
import locationAPI from '@/api/locationAPI.js';
import Cloc from '@/components/Clock/Cloc.jsx';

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
  const refreshQuote = useCallback(() => {
    setLoading(true);
    setError(null);
    loadQuote();
  }, [loadQuote]);
  const onClickOpenContent = () => setOpenContent(!openContent);

  useEffect(() => {
    loadQuote();
  }, [loadQuote]);

  useEffect(() => {
    locationAPI
      .getLocation()
      .then((result) => {
        const location = result.data.location;

        setLocation({
          countryCode: location.country?.alpha2,
          city: location.city?.name,
          code: result.data.timezone.code,
          timezone: result.data.timezone.id,
        });
      })
      .catch((err) => {
        setErrorLocation(err.message);
      })
      .finally(() => setLocationLoading(false));
  }, []);

  return (
    <main className={styles.main}>
      <section className={styles.time}>
        <Quote
          quote={quote}
          onClickRefreshButton={refreshQuote}
          loading={loading}
          error={error}
        />

        <Cloc
          location={location}
          loading={locationLoading}
          onClickRefreshButton={refreshQuote}
          error={errorLocation}
          openContent={openContent}
          onClickOpenContent={onClickOpenContent}
        />
      </section>
    </main>
  );
}

export default App;
