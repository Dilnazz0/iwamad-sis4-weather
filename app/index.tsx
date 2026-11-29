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
import { RecentList } from '../src/components/RecentList';
import { useTheme } from '../src/theme';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');
  const router = useRouter();
  const theme = useTheme();

  const navigateToCity = (cityName: string) => {
    const trimmed = cityName.trim();
    if (!trimmed) {
      setValidationError('Please enter a city name');
      return;
    }
    setValidationError('');
    router.push(`/weather/${encodeURIComponent(trimmed)}`);
  };

  const handleSearch = () => {
    navigateToCity(query);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { padding: theme.spacing.lg },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.inner}>
          <Text
            style={[
              styles.title,
              {
                color: theme.colors.textPrimary,
                fontSize: theme.fontSizes.title,
                fontFamily: theme.fontFamily,
              },
            ]}
          >
            Check the weather
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.fontSizes.body,
              fontFamily: theme.fontFamily,
              marginTop: theme.spacing.xs,
              marginBottom: theme.spacing.lg,
            }}
          >
            Enter any city in the world to see current temperature, humidity, and sky conditions.
          </Text>

          <TextInput
            value={query}
            onChangeText={(text) => {
              setQuery(text);
              if (validationError) setValidationError('');
            }}
            placeholder="e.g. Almaty, Tokyo, Oslo..."
            placeholderTextColor={theme.colors.placeholder}
            returnKeyType="search"
            onSubmitEditing={handleSearch}
            autoCapitalize="words"
            autoCorrect={false}
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.inputBg,
                color: theme.colors.textPrimary,
                borderColor: validationError ? theme.colors.danger : theme.colors.border,
                borderRadius: theme.radius.md,
                paddingHorizontal: theme.spacing.md,
                fontSize: theme.fontSizes.body,
                fontFamily: theme.fontFamily,
              },
            ]}
          />

          {validationError ? (
            <Text
              style={{
                color: theme.colors.danger,
                fontSize: theme.fontSizes.caption,
                fontFamily: theme.fontFamily,
                marginTop: theme.spacing.xs,
              }}
            >
              {validationError}
            </Text>
          ) : null}

          <Pressable
            onPress={handleSearch}
            style={({ pressed }) => [
              styles.button,
              {
                backgroundColor: theme.colors.accent,
                borderRadius: theme.radius.md,
                marginTop: theme.spacing.md,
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
              Get Weather
            </Text>
          </Pressable>

          <RecentList onSelect={navigateToCity} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: 520,
  },
  title: {
    fontWeight: '800',
  },
  input: {
    minHeight: 50,
    borderWidth: 1.5,
  },
  button: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
});