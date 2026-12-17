import { useCallback, useEffect, useRef, useState } from 'react';

/** Load something once, with pull-to-refresh. Keeps the last good data on a failed refresh. */
export function useLoad<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | undefined>();
  const [error, setError] = useState<Error | undefined>();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const ref = useRef(loader);
  ref.current = loader;

  const run = useCallback(async (isRefresh: boolean) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    try {
      setData(await ref.current());
      setError(undefined);
    } catch (e) {
      setError(e instanceof Error ? e : new Error(String(e)));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    run(false);
  }, [run]);

  return { data, error, loading, refreshing, refresh: () => run(true) };
}
