import { useCallback, useEffect, useState } from 'react';
import styles from './App.module.scss';
import Quote from '@/components/Quote/Quote.jsx';
import quoteAPI from '@/api/quoteAPI.js';
import Error from '@/components/Error/Error.jsx';

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    loadQuote();
  }, [loadQuote]);

  return (
    <main className={styles.main}>
      {loading && <p>Loading...</p>}
      {error && <Error message={error} onRetry={refreshQuote} />}
      {!loading && !error && (
        <Quote quote={quote} onClickRefreshButton={refreshQuote} />
      )}
    </main>
  );
}

export default App;
