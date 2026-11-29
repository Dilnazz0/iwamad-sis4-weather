import React, { createContext, useContext, useState } from 'react';

interface RecentSearchesContextValue {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
}

const RecentSearchesContext = createContext<RecentSearchesContextValue>({
  recent: [],
  add: () => {},
  remove: () => {},
});

export function RecentSearchesProvider({ children }: { children: React.ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  const add = (city: string) => {
    const trimmed = city.trim();
    if (!trimmed) return;
    setRecent((prev) => [
      trimmed,
      ...prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase()),
    ].slice(0, 5));
  };

  const remove = (city: string) => {
    setRecent((prev) =>
      prev.filter((item) => item.toLowerCase() !== city.trim().toLowerCase())
    );
  };

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches() {
  return useContext(RecentSearchesContext);
}