import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../src/theme';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';

const queryClient = new QueryClient();

export default function RootLayout() {
  const theme = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <StatusBar style={theme.isDark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.textPrimary,
            headerTitleStyle: {
              fontFamily: theme.fontFamily,
              fontWeight: '700',
            },
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen
            name="index"
            options={{ title: 'Weather Forecast' }}
          />
          <Stack.Screen
            name="weather/[city]"
            options={{ title: 'Weather' }}
          />
        </Stack>
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}