import { useEffect, useState } from 'react';

/** State that is mirrored to localStorage. Fails silently when storage is unavailable. */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode or storage full: keep working in memory */
    }
  }, [key, value]);

  return [value, setValue];
}
