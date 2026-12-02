import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../src/theme';
import { RecentList } from '../src/components/RecentList';

const POPULAR_CITIES = ['Almaty', 'Astana', 'Tokyo', 'London'];

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [city, setCity] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const navigateToCity = (targetCity: string) => {
    const trimmed = targetCity.trim();
    if (!trimmed) {
      setValidationError('Please enter a city name first');
      return;
    }
    setValidationError('');
    router.push(`/weather/${encodeURIComponent(trimmed)}`);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <View style={styles.heroBlock}>
            <View
              style={[
                styles.badge,
                { backgroundColor: theme.accentBg, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.badgeText, { color: theme.accent }]}>
                ✦ Real-Time Forecast
              </Text>
            </View>

            <Text style={[styles.title, { color: theme.text }]}>
              Check the weather
            </Text>
            <Text style={[styles.subtitle, { color: theme.textMuted }]}>
              Enter any city in the world to view live temperature, humidity, and sky conditions.
            </Text>
          </View>

          <View
            style={[
              styles.searchCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.label, { color: theme.text }]}>City name</Text>

            <View
              style={[
                styles.inputWrapper,
                {
                  backgroundColor: theme.bg,
                  borderColor: validationError
                    ? theme.danger
                    : isFocused
                      ? theme.accent
                      : theme.border,
                  borderWidth: isFocused || validationError ? 2 : 1,
                },
              ]}
            >
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                value={city}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onChangeText={(text) => {
                  setCity(text);
                  if (validationError) setValidationError('');
                }}
                onSubmitEditing={() => navigateToCity(city)}
                placeholder="e.g. Almaty, Tokyo, Oslo..."
                placeholderTextColor={theme.textMuted}
                returnKeyType="search"
                autoCapitalize="words"
                autoCorrect={false}
                style={[styles.input, { color: theme.text }]}
              />
              {city.length > 0 && (
                <Pressable
                  onPress={() => {
                    setCity('');
                    setValidationError('');
                  }}
                  hitSlop={8}
                  style={styles.clearBtn}
                >
                  <Text style={[styles.clearBtnText, { color: theme.textMuted }]}>✕</Text>
                </Pressable>
              )}
            </View>

            {validationError ? (
              <Text style={[styles.errorText, { color: theme.danger }]}>
                {validationError}
              </Text>
            ) : null}

            <Pressable
              onPress={() => navigateToCity(city)}
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor: theme.accent,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}
            >
              <Text style={[styles.primaryButtonText, { color: theme.accentText }]}>
                Get Weather →
              </Text>
            </Pressable>

            <View style={styles.quickSection}>
              <Text style={[styles.quickLabel, { color: theme.textMuted }]}>
                Popular cities:
              </Text>
              <View style={styles.chipsRow}>
                {POPULAR_CITIES.map((item) => (
                  <Pressable
                    key={item}
                    onPress={() => navigateToCity(item)}
                    style={({ pressed }) => [
                      styles.chip,
                      {
                        backgroundColor: theme.accentBg,
                        borderColor: theme.border,
                        opacity: pressed ? 0.75 : 1,
                      },
                    ]}
                  >
                    <Text style={[styles.chipText, { color: theme.accent }]}>
                      {item}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>

          <View
            style={[
              styles.recentCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <RecentList onSelect={navigateToCity} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 28,
    alignItems: 'center',
  },
  container: {
    width: '100%',
    maxWidth: 520,
    gap: 20,
  },
  heroBlock: { gap: 10 },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  searchCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 50,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    outlineStyle: 'none' as any,
  },
  clearBtn: { paddingLeft: 8 },
  clearBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 13,
    fontWeight: '500',
  },
  primaryButton: {
    minHeight: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  quickSection: {
    marginTop: 6,
    gap: 8,
  },
  quickLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  recentCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
  },
});