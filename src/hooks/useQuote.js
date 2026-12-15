import { useCallback, useEffect, useState } from 'react';
import quoteAPI from '@/api/quoteAPI.js';

export function useQuote() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadQuote = useCallback(() => {
    quoteAPI
      .getQuote()
      .then((data) => setQuote(data[0] ?? null))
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

  return { quote, loading, error, refreshQuote };
}
