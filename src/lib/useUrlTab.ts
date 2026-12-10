"use client";

import { useCallback, useSyncExternalStore } from "react";

const EVENT = "urltab";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("popstate", cb);
  };
}

/**
 * Tab state mirrored in the URL query (?plan=pool), so a selected tab can be shared.
 * The URL is the single source of truth; replaceState keeps history clean and the #hash intact.
 */
export function useUrlTab<T extends string>(param: string, initial: T, allowed: readonly T[]) {
  const read = useCallback((): T => {
    const v = new URLSearchParams(window.location.search).get(param) as T | null;
    return v && allowed.includes(v) ? v : initial;
  }, [param, initial, allowed]);

  const value = useSyncExternalStore(subscribe, read, () => initial);

  const set = useCallback(
    (v: T) => {
      const url = new URL(window.location.href);
      if (v === initial) url.searchParams.delete(param);
      else url.searchParams.set(param, v);
      history.replaceState(history.state, "", url.pathname + url.search + url.hash);
      window.dispatchEvent(new Event(EVENT));
    },
    [param, initial]
  );

  return [value, set] as const;
}
