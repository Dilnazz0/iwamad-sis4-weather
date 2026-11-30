import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme } from '../../src/theme';

export default function CityWeatherScreen() {
  const { city } = useLocalSearchParams<{ city?: string }>();
  const decodedCity = city ? decodeURIComponent(city) : '';
  const theme = useTheme();
  const { add } = useRecentSearches();

  const { data, isLoading, isError, error, refetch, isRefetching } =
    useCityWeather(decodedCity);

  useEffect(() => {
    if (data?.city?.name) {
      add(data.city.name);
    }
  }, [data?.city?.name]);

  const headerTitle = data?.city?.name || decodedCity || 'Weather';
  const isNotFound = error instanceof Error && error.message === 'City not found';

  return (
    <>
      <Stack.Screen options={{ title: headerTitle }} />
      <ScrollView
        style={{ flex: 1, backgroundColor: theme.colors.background }}
        contentContainerStyle={[
          styles.container,
          { padding: theme.spacing.lg },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={async () => { await refetch(); }}
            tintColor={theme.colors.accent}
          />
        }
      >
        <View style={styles.inner}>
          {isLoading ? (
            <View style={styles.centerBox}>
              <ActivityIndicator size="large" color={theme.colors.accent} />
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.fontSizes.body,
                  fontFamily: theme.fontFamily,
                  marginTop: theme.spacing.md,
                }}
              >
                Loading weather
              </Text>
            </View>
          ) : isError ? (
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.dangerBg,
                  borderColor: theme.colors.danger,
                  borderRadius: theme.radius.lg,
                  padding: theme.spacing.lg,
                },
              ]}
            >
              <Text
                style={[
                  styles.errorTitle,
                  {
                    color: theme.colors.danger,
                    fontSize: theme.fontSizes.subtitle,
                    fontFamily: theme.fontFamily,
                  },
                ]}
              >
                {isNotFound ? 'City not found' : 'Could not load the weather'}
              </Text>
              <Text
                style={{
                  color: theme.colors.textPrimary,
                  fontSize: theme.fontSizes.body,
                  fontFamily: theme.fontFamily,
                  marginTop: theme.spacing.xs,
                  marginBottom: theme.spacing.md,
                }}
              >
                {isNotFound
                  ? `We couldn't find "${decodedCity}". Check the spelling and try another city.`
                  : 'Please check your internet connection and try again.'}
              </Text>

              {!isNotFound && (
                <Pressable
                  onPress={() => refetch()}
                  style={({ pressed }) => [
                    styles.retryButton,
                    {
                      backgroundColor: theme.colors.accent,
                      borderRadius: theme.radius.md,
                      paddingHorizontal: theme.spacing.lg,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: theme.colors.accentText,
                      fontSize: theme.fontSizes.body,
                      fontFamily: theme.fontFamily,
                      fontWeight: '700',
                    }}
                  >
                    Retry
                  </Text>
                </Pressable>
              )}
            </View>
          ) : data ? (
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.lg,
                  padding: theme.spacing.xl,
                },
              ]}
            >
              <Text
                style={[
                  styles.cityName,
                  {
                    color: theme.colors.textPrimary,
                    fontSize: theme.fontSizes.title,
                    fontFamily: theme.fontFamily,
                  },
                ]}
              >
                {data.city.name}
              </Text>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: theme.fontSizes.body,
                  fontFamily: theme.fontFamily,
                  marginTop: 2,
                }}
              >
                {data.city.country}
              </Text>

              <Text
                style={[
                  styles.temp,
                  {
                    color: theme.colors.accent,
                    fontSize: theme.fontSizes.hero,
                    fontFamily: theme.fontFamily,
                    marginVertical: theme.spacing.lg,
                  },
                ]}
              >
                {Math.round(data.weather.temperature)}°C
              </Text>

              <View
                style={[
                  styles.metaRow,
                  {
                    borderTopColor: theme.colors.border,
                    paddingTop: theme.spacing.md,
                  },
                ]}
              >
                <View style={styles.metaItem}>
                  <Text
                    style={{
                      color: theme.colors.textSecondary,
                      fontSize: theme.fontSizes.caption,
                      fontFamily: theme.fontFamily,
                    }}
                  >
                    Condition
                  </Text>
                  <Text
                    style={[
                      styles.metaValue,
                      {
                        color: theme.colors.textPrimary,
                        fontSize: theme.fontSizes.subtitle,
                        fontFamily: theme.fontFamily,
                        marginTop: 4,
                      },
                    ]}
                  >
                    {describeWeather(data.weather.weatherCode)}
                  </Text>
                </View>

                <View style={styles.metaItem}>
                  <Text
                    style={{
                      color: theme.colors.textSecondary,
                      fontSize: theme.fontSizes.caption,
                      fontFamily: theme.fontFamily,
                    }}
                  >
                    Humidity
                  </Text>
                  <Text
                    style={[
                      styles.metaValue,
                      {
                        color: theme.colors.textPrimary,
                        fontSize: theme.fontSizes.subtitle,
                        fontFamily: theme.fontFamily,
                        marginTop: 4,
                      },
                    ]}
                  >
                    {data.weather.humidity}%
                  </Text>
                </View>
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: 520,
  },
  centerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  card: {
    borderWidth: 1,
    alignItems: 'center',
  },
  cityName: {
    fontWeight: '800',
    textAlign: 'center',
  },
  temp: {
    fontWeight: '800',
  },
  metaRow: {
    width: '100%',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metaItem: {
    alignItems: 'center',
  },
  metaValue: {
    fontWeight: '700',
  },
  errorTitle: {
    fontWeight: '700',
    textAlign: 'center',
  },
  retryButton: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
});