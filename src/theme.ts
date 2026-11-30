import { Platform, useColorScheme } from 'react-native';

export interface AppTheme {
  isDark: boolean;
  colors: {
    background: string;
    surface: string;
    surfaceElevated: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    accentText: string;
    border: string;
    danger: string;
    dangerBg: string;
    inputBg: string;
    placeholder: string;
  };
  fontSizes: {
    hero: number;
    title: number;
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
  };
  fontFamily: string;
}

const fontFamily =
  Platform.select({
    ios: 'Avenir Next',
    android: 'sans-serif-medium',
    default: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
  }) ?? 'System';

export const lightTheme: AppTheme = {
  isDark: false,
  colors: {
    background: '#F0F4F8',
    surface: '#FFFFFF',
    surfaceElevated: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    accent: '#0284C7',
    accentText: '#FFFFFF',
    border: '#CBD5E1',
    danger: '#B91C1C',
    dangerBg: '#FEE2E2',
    inputBg: '#FFFFFF',
    placeholder: '#64748B',
  },
  fontSizes: {
    hero: 56,
    title: 26,
    subtitle: 18,
    body: 16,
    caption: 13,
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 20,
  },
  fontFamily,
};

export const darkTheme: AppTheme = {
  isDark: true,
  colors: {
    background: '#0B1120',
    surface: '#162032',
    surfaceElevated: '#1E293B',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    accent: '#38BDF8',
    accentText: '#0B1120',
    border: '#334155',
    danger: '#FCA5A5',
    dangerBg: '#450A0A',
    inputBg: '#162032',
    placeholder: '#64748B',
  },
  fontSizes: {
    hero: 56,
    title: 26,
    subtitle: 18,
    body: 16,
    caption: 13,
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 20,
  },
  fontFamily,
};

export function useTheme(): AppTheme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}