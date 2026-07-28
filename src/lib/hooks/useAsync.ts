"use client";
import * as React from "react";
import { ApiError } from "@/lib/api/client";

export type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

// Fetches `fn()` when `deps` (or the reload nonce) change. Loading state is
// reset during render — not inside the effect — so the React 19 lint rule
// `set-state-in-effect` is satisfied.
export function useAsync<T>(
  fn: () => Promise<T>,
  deps: React.DependencyList = []
): AsyncState<T> & { reload: () => void } {
  const [nonce, setNonce] = React.useState(0);
  const [state, setState] = React.useState<AsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const [prevKey, setPrevKey] = React.useState<React.DependencyList>([nonce, ...deps]);
  const currentKey: React.DependencyList = [nonce, ...deps];
  const keyChanged =
    currentKey.length !== prevKey.length ||
    currentKey.some((v, i) => v !== prevKey[i]);
  if (keyChanged) {
    setPrevKey(currentKey);
    setState((s) => ({ ...s, loading: true, error: null }));
  }

  const reload = React.useCallback(() => setNonce((n) => n + 1), []);

  React.useEffect(() => {
    let cancelled = false;
    fn()
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message =
          err instanceof ApiError
            ? err.message
            : err instanceof Error
              ? err.message
              : "Something went wrong.";
        setState((s) => ({ data: s.data, loading: false, error: message }));
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nonce, ...deps]);

  return { ...state, reload };
}
