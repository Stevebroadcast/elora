import { createContext, useCallback, useContext, useRef, useState } from 'react';

const UIContext = createContext(null);

/** Global UI state: search overlay and a single, polite toast message. */
export function UIProvider({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const notify = useCallback((message) => {
    clearTimeout(timer.current);
    setToast({ message, id: Date.now() });
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return (
    <UIContext.Provider value={{ searchOpen, openSearch, closeSearch, toast, notify }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used inside UIProvider');
  return ctx;
}
