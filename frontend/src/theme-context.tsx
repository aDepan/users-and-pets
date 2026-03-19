import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import { theme } from './theme';

const NARROW_BREAKPOINT = 780;

type ThemeContextValue = {
  theme: typeof theme;
  isNarrow: boolean;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme,
  isNarrow: false,
});

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [isNarrow, setIsNarrow] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= NARROW_BREAKPOINT : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleResize = () => {
      setIsNarrow(window.innerWidth <= NARROW_BREAKPOINT);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isNarrow,
    }),
    [isNarrow],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  return useContext(ThemeContext);
}
