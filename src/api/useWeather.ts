import { useQuery } from '@tanstack/react-query';
import { searchCity, getCurrentWeather, City, CurrentWeather } from './weather';

export function useCityWeather(name: string) {
  const trimmedName = name.trim().toLowerCase();

  return useQuery<{ city: City; weather: CurrentWeather }, Error>({
    queryKey: ['weather', trimmedName],
    enabled: Boolean(trimmedName),
    staleTime: 5 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error.message === 'City not found') {
        return false;
      }
      return failureCount < 2;
    },
    queryFn: async () => {
      const city = await searchCity(name.trim());
      const weather = await getCurrentWeather(city.latitude, city.longitude);
      return { city, weather };
    },
  });
}