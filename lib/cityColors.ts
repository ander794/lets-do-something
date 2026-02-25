export interface CityColorScheme {
  bg: string;
  text: string;
  chipActive: string;
  chipInactive: string;
  cardBadge: string;
  sectionHeader: string;
  accent: string;
}

const CITY_COLORS: CityColorScheme[] = [
  {
    bg: 'bg-violet-500',
    text: 'text-white',
    chipActive: 'bg-violet-500 text-white border-violet-500',
    chipInactive: 'bg-white/40 text-violet-700 border-violet-200 hover:bg-violet-50',
    cardBadge: 'bg-violet-100 text-violet-700 border-violet-200',
    sectionHeader: 'text-violet-700 border-violet-200',
    accent: '#8B5CF6',
  },
  {
    bg: 'bg-rose-500',
    text: 'text-white',
    chipActive: 'bg-rose-500 text-white border-rose-500',
    chipInactive: 'bg-white/40 text-rose-700 border-rose-200 hover:bg-rose-50',
    cardBadge: 'bg-rose-100 text-rose-700 border-rose-200',
    sectionHeader: 'text-rose-700 border-rose-200',
    accent: '#F43F5E',
  },
  {
    bg: 'bg-emerald-500',
    text: 'text-white',
    chipActive: 'bg-emerald-500 text-white border-emerald-500',
    chipInactive: 'bg-white/40 text-emerald-700 border-emerald-200 hover:bg-emerald-50',
    cardBadge: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    sectionHeader: 'text-emerald-700 border-emerald-200',
    accent: '#10B981',
  },
  {
    bg: 'bg-amber-500',
    text: 'text-white',
    chipActive: 'bg-amber-500 text-white border-amber-500',
    chipInactive: 'bg-white/40 text-amber-700 border-amber-200 hover:bg-amber-50',
    cardBadge: 'bg-amber-100 text-amber-700 border-amber-200',
    sectionHeader: 'text-amber-700 border-amber-200',
    accent: '#F59E0B',
  },
  {
    bg: 'bg-sky-500',
    text: 'text-white',
    chipActive: 'bg-sky-500 text-white border-sky-500',
    chipInactive: 'bg-white/40 text-sky-700 border-sky-200 hover:bg-sky-50',
    cardBadge: 'bg-sky-100 text-sky-700 border-sky-200',
    sectionHeader: 'text-sky-700 border-sky-200',
    accent: '#0EA5E9',
  },
];

export function getCityColor(index: number): CityColorScheme {
  return CITY_COLORS[index % CITY_COLORS.length];
}

export function getCityColorByName(cityName: string, cities: string[]): CityColorScheme {
  const index = cities.indexOf(cityName);
  return getCityColor(index >= 0 ? index : 0);
}
