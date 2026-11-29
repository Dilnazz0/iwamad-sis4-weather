import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

interface RecentListProps {
  onSelect: (city: string) => void;
}

export function RecentList({ onSelect }: RecentListProps) {
  const { recent, remove } = useRecentSearches();
  const theme = useTheme();

  if (recent.length === 0) {
    return null;
  }

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      <Text
        style={[
          styles.heading,
          {
            color: theme.colors.textPrimary,
            fontSize: theme.fontSizes.subtitle,
            fontFamily: theme.fontFamily,
          },
        ]}
      >
        Recent searches
      </Text>
      <Text
        style={{
          color: theme.colors.textSecondary,
          fontSize: theme.fontSizes.caption,
          fontFamily: theme.fontFamily,
          marginTop: 2,
          marginBottom: theme.spacing.sm,
        }}
      >
        Tap a city to open, long-press to remove
      </Text>

      <View style={{ gap: theme.spacing.xs }}>
        {recent.map((city) => (
          <Pressable
            key={city}
            onPress={() => onSelect(city)}
            onLongPress={() => remove(city)}
            style={({ pressed }) => [
              styles.row,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.md,
                paddingHorizontal: theme.spacing.md,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <Text
              style={{
                color: theme.colors.textPrimary,
                fontSize: theme.fontSizes.body,
                fontFamily: theme.fontFamily,
                fontWeight: '500',
              }}
            >
              {city}
            </Text>
            <Text
              style={{
                color: theme.colors.accent,
                fontSize: theme.fontSizes.caption,
                fontFamily: theme.fontFamily,
                fontWeight: '600',
              }}
            >
              Open →
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontWeight: '700',
  },
  row: {
    minHeight: 48,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});