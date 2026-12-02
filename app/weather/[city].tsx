import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '../../src/theme';
import { useCityWeather } from '../../src/api/useWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { describeWeather } from '../../src/lib/describeWeather';

function getWeatherIcon(condition: string): string {
  const c = condition.toLowerCase();
  if (c.includes('clear') || c.includes('sun')) return '☀️';
  if (c.includes('partly') || c.includes('mainly')) return '⛅';
  if (c.includes('cloud') || c.includes('overcast')) return '☁️';
  if (c.includes('fog') || c.includes('mist')) return '🌫️';
  if (c.includes('drizzle') || c.includes('rain') || c.includes('shower')) return '🌧️';
  if (c.includes('snow')) return '❄️';
  if (c.includes('thunder') || c.includes('storm')) return '⛈️';
  return '🌤️';
}

function getWeatherTip(tempC: number, condition: string): string {
  const c = condition.toLowerCase();
  if (c.includes('thunder') || c.includes('storm')) {
    return '⚡ Stormy weather — best to stay indoors if possible.';
  }
  if (c.includes('rain') || c.includes('drizzle') || c.includes('shower')) {
    return '☂️ Looks rainy — grab an umbrella before heading out.';
  }
  if (c.includes('snow') || tempC <= 0) {
    return '🧥 Freezing outside — wear a warm coat and gloves.';
  }
  if (tempC >= 22) {
    return '🕶️ Warm and pleasant — great weather for a walk.';
  }
  return '🧣 Mild conditions — a light jacket will keep you comfortable.';
}

export default function CityWeatherScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [unit, setUnit] = useState<'C' | 'F'>('C');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  const params = useLocalSearchParams<{ city?: string | string[] }>();
  const rawCity = Array.isArray(params.city) ? params.city[0] : params.city;
  const decodedCity = decodeURIComponent(rawCity ?? '').trim();

  const { data, isLoading, isError, error, refetch, isRefetching } =
    useCityWeather(decodedCity);
  const { add } = useRecentSearches();

  useEffect(() => {
    if (data?.city?.name) {
      add(data.city.name);
      fadeAnim.setValue(0);
      slideAnim.setValue(16);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 280,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 280,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [data?.city?.name]);

  const isNotFound =
    isError &&
    error instanceof Error &&
    error.message.toLowerCase().includes('not found');

  const tempC = data?.weather?.temperature ?? 0;
  const conditionText = data?.weather
    ? describeWeather(data.weather.weatherCode)
    : 'Clear';
  const humidityVal = data?.weather?.humidity ?? 0;

  const displayTemp = data
    ? unit === 'C'
      ? `${Math.round(tempC)}°C`
      : `${Math.round((tempC * 9) / 5 + 32)}°F`
    : '';

  return (
    <ScrollView
      style={[styles.flex, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => {
            void refetch();
          }}
          tintColor={theme.accent}
        />
      }
    >
      <Stack.Screen options={{ title: decodedCity || 'Weather' }} />

      <View style={styles.container}>
        {isLoading ? (
          <View
            style={[
              styles.stateCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <ActivityIndicator size="large" color={theme.accent} />
            <Text style={[styles.stateText, { color: theme.textMuted }]}>
              Loading weather
            </Text>
          </View>
        ) : isNotFound ? (
          <View
            style={[
              styles.stateCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <View style={[styles.iconCircle, { backgroundColor: theme.dangerBg }]}>
              <Text style={styles.emojiLarge}>🔍</Text>
            </View>
            <Text style={[styles.stateTitle, { color: theme.text }]}>
              City not found
            </Text>
            <Text style={[styles.stateText, { color: theme.textMuted }]}>
              We couldn’t find any weather data for “{decodedCity}”. Check the spelling and try again.
            </Text>
            <Pressable
              onPress={() => router.replace('/')}
              style={[styles.actionBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.actionBtnText, { color: theme.accentText }]}>
                Back to Search
              </Text>
            </Pressable>
          </View>
        ) : isError ? (
          <View
            style={[
              styles.stateCard,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <View style={[styles.iconCircle, { backgroundColor: theme.dangerBg }]}>
              <Text style={styles.emojiLarge}>📡</Text>
            </View>
            <Text style={[styles.stateTitle, { color: theme.text }]}>
              Could not load the weather
            </Text>
            <Text style={[styles.stateText, { color: theme.textMuted }]}>
              Unable to load weather right now. Please check your internet connection.
            </Text>
            <Pressable
              onPress={() => {
                void refetch();
              }}
              style={[styles.actionBtn, { backgroundColor: theme.accent }]}
            >
              <Text style={[styles.actionBtnText, { color: theme.accentText }]}>
                Retry
              </Text>
            </Pressable>
          </View>
        ) : data ? (
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              gap: 16,
            }}
          >
            <View
              style={[
                styles.weatherCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              {/* Top Row: Live Pill + C/F Toggle */}
              <View style={styles.topControls}>
                <View style={[styles.livePill, { backgroundColor: theme.accentBg }]}>
                  <Text style={[styles.livePillText, { color: theme.accent }]}>
                    ● LIVE WEATHER
                  </Text>
                </View>

                <View
                  style={[
                    styles.unitSwitch,
                    { backgroundColor: theme.bg, borderColor: theme.border },
                  ]}
                >
                  {(['C', 'F'] as const).map((item) => {
                    const active = unit === item;
                    return (
                      <Pressable
                        key={item}
                        onPress={() => setUnit(item)}
                        style={[
                          styles.unitBtn,
                          active && { backgroundColor: theme.accent },
                        ]}
                      >
                        <Text
                          style={[
                            styles.unitBtnText,
                            { color: active ? theme.accentText : theme.textMuted },
                          ]}
                        >
                          °{item}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {/* City & Country */}
              <View style={styles.locationBlock}>
                <Text style={[styles.cityName, { color: theme.text }]}>
                  {data.city.name}
                </Text>
                {data.city.country ? (
                  <Text style={[styles.countryName, { color: theme.textMuted }]}>
                    {data.city.country}
                  </Text>
                ) : null}
              </View>

              {/* Temperature + Weather Icon */}
              <View style={styles.tempRow}>
                <View
                  style={[
                    styles.weatherIconBadge,
                    { backgroundColor: theme.accentBg, borderColor: theme.border },
                  ]}
                >
                  <Text style={styles.weatherEmoji}>
                    {getWeatherIcon(conditionText)}
                  </Text>
                </View>
                <Text style={[styles.temperature, { color: theme.accent }]}>
                  {displayTemp}
                </Text>
              </View>

              {/* Metrics */}
              <View style={styles.metricsRow}>
                <View
                  style={[
                    styles.metricBox,
                    { backgroundColor: theme.bg, borderColor: theme.border },
                  ]}
                >
                  <Text style={[styles.metricLabel, { color: theme.textMuted }]}>
                    🌤 Condition
                  </Text>
                  <Text style={[styles.metricValue, { color: theme.text }]}>
                    {conditionText}
                  </Text>
                </View>

                <View
                  style={[
                    styles.metricBox,
                    { backgroundColor: theme.bg, borderColor: theme.border },
                  ]}
                >
                  <Text style={[styles.metricLabel, { color: theme.textMuted }]}>
                    💧 Humidity
                  </Text>
                  <Text style={[styles.metricValue, { color: theme.text }]}>
                    {humidityVal}%
                  </Text>
                </View>
              </View>

              {/* Smart Tip Banner */}
              <View
                style={[
                  styles.tipBanner,
                  { backgroundColor: theme.accentBg, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.tipText, { color: theme.text }]}>
                  {getWeatherTip(tempC, conditionText)}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => router.push('/')}
              style={({ pressed }) => [
                styles.secondaryBtn,
                {
                  backgroundColor: theme.accentBg,
                  borderColor: theme.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text style={[styles.secondaryBtnText, { color: theme.accent }]}>
                ← Search another city
              </Text>
            </Pressable>
          </Animated.View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    maxWidth: 480,
    gap: 16,
  },
  weatherCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    gap: 20,
  },
  topControls: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  livePill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  livePillText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  unitSwitch: {
    flexDirection: 'row',
    borderRadius: 10,
    borderWidth: 1,
    padding: 2,
  },
  unitBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 7,
  },
  unitBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  locationBlock: {
    alignItems: 'center',
    gap: 4,
  },
  cityName: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  countryName: {
    fontSize: 15,
    fontWeight: '500',
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  weatherIconBadge: {
    width: 72,
    height: 72,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherEmoji: { fontSize: 38 },
  temperature: {
    fontSize: 60,
    fontWeight: '800',
    letterSpacing: -2,
  },
  metricsRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  metricBox: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    gap: 6,
  },
  metricLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  metricValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  tipBanner: {
    width: '100%',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tipText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 20,
  },
  secondaryBtn: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  stateCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 28,
    alignItems: 'center',
    gap: 14,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiLarge: { fontSize: 30 },
  stateTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  stateText: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  actionBtn: {
    marginTop: 8,
    minHeight: 46,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});