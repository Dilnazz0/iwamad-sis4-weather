import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, Stack } from 'expo-router';
import { useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Page Not Found' }} />
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.background, padding: theme.spacing.lg },
        ]}
      >
        <Text
          style={[
            styles.code,
            {
              color: theme.colors.accent,
              fontSize: theme.fontSizes.hero,
              fontFamily: theme.fontFamily,
            },
          ]}
        >
          404
        </Text>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.textPrimary,
              fontSize: theme.fontSizes.title,
              fontFamily: theme.fontFamily,
              marginTop: theme.spacing.sm,
            },
          ]}
        >
          Screen not found
        </Text>
        <Text
          style={[
            styles.subtitle,
            {
              color: theme.colors.textSecondary,
              fontSize: theme.fontSizes.body,
              fontFamily: theme.fontFamily,
              marginTop: theme.spacing.xs,
              marginBottom: theme.spacing.lg,
            },
          ]}
        >
          The page you are looking for does not exist.
        </Text>

        <Link href="/" asChild>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: theme.colors.accent,
                borderRadius: theme.radius.md,
                paddingHorizontal: theme.spacing.lg,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text
              style={{
                color: theme.colors.accentText,
                fontSize: theme.fontSizes.body,
                fontFamily: theme.fontFamily,
                fontWeight: '600',
              }}
            >
              Back to Search
            </Text>
          </Pressable>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  code: {
    fontWeight: '800',
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  button: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});