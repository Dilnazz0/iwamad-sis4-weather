import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Stack.Screen options={{ title: 'Page Not Found' }} />

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <View style={[styles.codeBadge, { backgroundColor: theme.accentBg }]}>
          <Text style={[styles.codeText, { color: theme.accent }]}>404</Text>
        </View>

        <Text style={[styles.title, { color: theme.text }]}>
          Page not found
        </Text>
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          The route you opened doesn’t exist. Head back to search weather in your city.
        </Text>

        <Pressable
          onPress={() => router.replace('/')}
          style={[styles.button, { backgroundColor: theme.accent }]}
        >
          <Text style={[styles.buttonText, { color: theme.accentText }]}>
            Go to Home
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 24,
    borderWidth: 1,
    padding: 28,
    alignItems: 'center',
    gap: 14,
  },
  codeBadge: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 16,
  },
  codeText: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    marginTop: 8,
    minHeight: 48,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
  },
});