import React, { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';
import { ThemeProvider, useThemeControls } from '../src/theme';

function AppStack() {
  const { theme, toggleTheme } = useThemeControls();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.bgSoft },
        headerTintColor: theme.text,
        headerTitleStyle: { fontWeight: '700', color: theme.text },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: theme.bg },
        headerRight: () => (
          <Pressable
            onPress={toggleTheme}
            accessibilityLabel="Switch theme"
            style={{
              backgroundColor: theme.accentBg,
              width: 38,
              height: 38,
              borderRadius: 19,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
              borderWidth: 1,
              borderColor: theme.border,
            }}
          >
            <Text style={{ fontSize: 17 }}>{theme.isDark ? '☀️' : '🌙'}</Text>
          </Pressable>
        ),
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Weather Forecast' }} />
      <Stack.Screen name="weather/[city]" options={{ title: 'City Weather' }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RecentSearchesProvider>
          <AppStack />
        </RecentSearchesProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}