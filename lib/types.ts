export type GroupType = 'family' | 'couple' | 'solo';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface WeatherData {
  temperature: number;
  weatherCode: number;
  emoji: string;
}

export interface City {
  name: string;
  country: string;
  countryFlag: string;
  lat: number;
  lon: number;
  weather?: WeatherData;
}

export interface Activity {
  id: string;
  title: string;
  emoji: string;
  category: string;
  city: string;
  countryFlag: string;
  description: string;
  weatherNote: string;
  duration: string;
  priceRange: string;
  mapSearchQuery: string;
  tags: string[];
}

export interface OnboardingData {
  groupType: GroupType | null;
  vibes: string[];
  cities: City[];
  date: string;
  timeOfDay: TimeOfDay | null;
}
