import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

interface RecentListProps {
  onSelect: (city: string) => void;
}

const MIN_TOUCH_TARGET = 44;

export function RecentList({ onSelect }: RecentListProps): React.JSX.Element | null {
  const { recent, remove } = useRecentSearches();
  const { colors, fontSizes, spacing, radius, fontFamily } = useTheme();

  if (recent.length === 0) {
    return null;
  }

  return (
    <View style={{ marginTop: spacing.md }}>
      <Text
        accessibilityRole="header"
        style={{
          color: colors.textPrimary,
          fontSize: fontSizes.subtitle,
          fontFamily: fontFamily,
          marginBottom: spacing.xs,
          fontWeight: 700,
          borderColor: colors.border,
        }}
      >
        Recent searches
      </Text>
      <Text
        style={{
          color: colors.textSecondary,
          fontSize: fontSizes.caption,
          fontFamily: fontFamily,
          marginBottom: spacing.sm,
        }}
      >
        Tap a city to open, long-press to remove
      </Text>
      {recent.map((city) => (
        <Pressable
          key={city.toLowerCase()}
          accessibilityRole="button"
          accessibilityLabel={`${city}. Tap to open, long-press to remove`}
          onPress={() => onSelect(city)}
          onLongPress={() => remove(city)}
          style={({ pressed }) => [
            styles.item,
            {
              backgroundColor: pressed ? colors.border : colors.surfaceElevated,
              borderColor: colors.surfaceElevated,
              borderRadius: radius.md,
              paddingHorizontal: spacing.md,
              marginBottom: spacing.xs,
            },
          ]}
        >
          <Text
            style={{
              color: colors.textPrimary,
              fontSize: fontSizes.body,
              fontFamily: fontFamily,
            }}
          >
            {city}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
  },
});