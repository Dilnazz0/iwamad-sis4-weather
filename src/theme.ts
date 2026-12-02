import React, { createContext, useContext, useState } from 'react';
import { Platform, useColorScheme } from 'react-native';

export interface AppTheme {
  isDark: boolean;
  bg: string;
  bgSoft: string;
  card: string;
  text: string;
  textMuted: string;
  accent: string;
  accentBg: string;
  accentText: string;
  border: string;
  danger: string;
  dangerBg: string;
  colors: {
    background: string;
    surface: string;
    surfaceElevated: string;
    card: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    border: string;
    danger: string;
  };
  fontSizes: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    subtitle: number;
    body: number;
    caption: number;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  radius: {
    sm: number;
    md: number;
    lg: number;
    full: number;
  };
  fontFamily: string;
}

const sharedMetrics = {
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    subtitle: 18,
    body: 16,
    caption: 13,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 18,
    full: 999,
  },
  fontFamily: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
  }) as string,
};

export const lightTheme: AppTheme = {
  isDark: false,
  bg: '#f7f7fb',
  bgSoft: '#ffffff',
  card: '#ffffff',
  text: '#111827',
  textMuted: '#5b6472',
  accent: '#7c3aed',
  accentBg: '#f3f0ff',
  accentText: '#ffffff',
  border: '#e5e7eb',
  danger: '#dc2626',
  dangerBg: '#fef2f2',
  colors: {
    background: '#f7f7fb',
    surface: '#f3f0ff',
    surfaceElevated: '#ffffff',
    card: '#ffffff',
    textPrimary: '#111827',
    textSecondary: '#5b6472',
    accent: '#7c3aed',
    border: '#e5e7eb',
    danger: '#dc2626',
  },
  ...sharedMetrics,
};

export const darkTheme: AppTheme = {
  isDark: true,
  bg: '#0b1220',
  bgSoft: '#131a2a',
  card: '#131a2a',
  text: '#e5e7eb',
  textMuted: '#9aa3b2',
  accent: '#a78bfa',
  accentBg: '#1e1836',
  accentText: '#0b1220',
  border: '#1f2937',
  danger: '#f87171',
  dangerBg: '#2a151b',
  colors: {
    background: '#0b1220',
    surface: '#1e1836',
    surfaceElevated: '#131a2a',
    card: '#131a2a',
    textPrimary: '#e5e7eb',
    textSecondary: '#9aa3b2',
    accent: '#a78bfa',
    border: '#1f2937',
    danger: '#f87171',
  },
  ...sharedMetrics,
};

interface ThemeContextValue {
  theme: AppTheme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [override, setOverride] = useState<'light' | 'dark' | null>(null);

  const activeMode = override ?? (systemScheme === 'dark' ? 'dark' : 'light');
  const theme = activeMode === 'dark' ? darkTheme : lightTheme;

  const toggleTheme = () => {
    setOverride((prev) => {
      const current = prev ?? (systemScheme === 'dark' ? 'dark' : 'light');
      return current === 'dark' ? 'light' : 'dark';
    });
  };

  return React.createElement(
    ThemeContext.Provider,
    { value: { theme, toggleTheme } },
    children
  );
}

export function useTheme(): AppTheme {
  const ctx = useContext(ThemeContext);
  const systemScheme = useColorScheme();
  if (ctx) return ctx.theme;
  return systemScheme === 'dark' ? darkTheme : lightTheme;
}

export function useThemeControls(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  const systemScheme = useColorScheme();
  if (ctx) return ctx;
  return {
    theme: systemScheme === 'dark' ? darkTheme : lightTheme,
    toggleTheme: () => {},
  };
}