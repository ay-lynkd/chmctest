import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { colors as lightColors } from './constants';

export type ThemeColors = Record<keyof typeof lightColors, string>;

const darkColors: ThemeColors = {
  ...lightColors,
  background: '#121212',
  surface: '#1E1E1E',
  surfaceCard: '#2C2C2C',
  text: '#E0E0E0',
  textSecondary: '#B0B0B0',
  textMuted: '#808080',
  border: '#3A3A3A',
};

type ThemeContextValue = {
  isDark: boolean;
  setDark: (dark: boolean) => void;
  colors: ThemeColors;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setDark] = useState(false);
  const colors = useMemo(() => (isDark ? darkColors : lightColors), [isDark]);
  const setDarkCallback = useCallback((dark: boolean) => setDark(dark), []);
  const value = useMemo(
    () => ({ isDark, setDark: setDarkCallback, colors }),
    [isDark, setDarkCallback]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      isDark: false,
      setDark: () => {},
      colors: lightColors as ThemeColors,
    };
  }
  return ctx;
}
