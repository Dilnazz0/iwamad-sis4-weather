import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

interface RecentSearchesValue {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
}

const RecentSearchesContext = createContext<RecentSearchesValue | null>(null);

interface ProviderProps {
  children: React.ReactNode;
}

export function RecentSearchesProvider({ children }: ProviderProps): React.JSX.Element {
  const [recent, setRecent] = useState<string[]>([]);
  const recentRef = useRef<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    void loadRecent().then((stored) => {
      if (cancelled) {
        return;
      }
      const merged = recentRef.current.reduceRight(
        (acc, city) => addRecent(acc, city),
        stored,
      );
      recentRef.current = merged;
      setRecent(merged);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const add = useCallback((city: string): void => {
    const next = addRecent(recentRef.current, city);
    recentRef.current = next;
    setRecent(next);
    void saveRecent(next);
  }, []);

  const remove = useCallback((city: string): void => {
    const next = removeRecent(recentRef.current, city);
    recentRef.current = next;
    setRecent(next);
    void saveRecent(next);
  }, []);

  const value = useMemo<RecentSearchesValue>(
    () => ({ recent, add, remove }),
    [recent, add, remove],
  );

  return (
    <RecentSearchesContext.Provider value={value}>{children}</RecentSearchesContext.Provider>
  );
}

export function useRecentSearches(): RecentSearchesValue {
  const ctx = useContext(RecentSearchesContext);
  if (ctx === null) {
    throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  }
  return ctx;
}