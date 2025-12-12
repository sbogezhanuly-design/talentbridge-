import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Region {
  id: string;
  name: { en: string; ru: string; kk: string };
  code: string;
}

export const kazakhstanRegions: Region[] = [
  { id: '1', name: { en: 'Akmola', ru: 'Акмолинская', kk: 'Ақмола' }, code: 'AKM' },
  { id: '2', name: { en: 'Aktobe', ru: 'Актюбинская', kk: 'Ақтөбе' }, code: 'AKT' },
  { id: '3', name: { en: 'Almaty', ru: 'Алматинская', kk: 'Алматы' }, code: 'ALM' },
  { id: '4', name: { en: 'Atyrau', ru: 'Атырауская', kk: 'Атырау' }, code: 'ATY' },
  { id: '5', name: { en: 'East Kazakhstan', ru: 'Восточно-Казахстанская', kk: 'Шығыс Қазақстан' }, code: 'VKO' },
  { id: '6', name: { en: 'Zhambyl', ru: 'Жамбылская', kk: 'Жамбыл' }, code: 'ZHA' },
  { id: '7', name: { en: 'West Kazakhstan', ru: 'Западно-Казахстанская', kk: 'Батыс Қазақстан' }, code: 'ZAP' },
  { id: '8', name: { en: 'Karaganda', ru: 'Карагандинская', kk: 'Қарағанды' }, code: 'KAR' },
  { id: '9', name: { en: 'Kostanay', ru: 'Костанайская', kk: 'Қостанай' }, code: 'KOS' },
  { id: '10', name: { en: 'Kyzylorda', ru: 'Кызылординская', kk: 'Қызылорда' }, code: 'KYZ' },
  { id: '11', name: { en: 'Mangystau', ru: 'Мангистауская', kk: 'Маңғыстау' }, code: 'MAN' },
  { id: '12', name: { en: 'Pavlodar', ru: 'Павлодарская', kk: 'Павлодар' }, code: 'PAV' },
  { id: '13', name: { en: 'North Kazakhstan', ru: 'Северо-Казахстанская', kk: 'Солтүстік Қазақстан' }, code: 'SEV' },
  { id: '14', name: { en: 'Turkestan', ru: 'Туркестанская', kk: 'Түркістан' }, code: 'TUR' },
  { id: '15', name: { en: 'Almaty City', ru: 'Город Алматы', kk: 'Алматы қаласы' }, code: 'ALA' },
  { id: '16', name: { en: 'Astana City', ru: 'Город Астана', kk: 'Астана қаласы' }, code: 'AST' },
  { id: '17', name: { en: 'Shymkent City', ru: 'Город Шымкент', kk: 'Шымкент қаласы' }, code: 'SHY' },
];

interface RegionState {
  selectedRegion: Region | null;
  setRegion: (region: Region) => void;
  getRegionName: (region: Region) => string;
}

export const useRegionStore = create<RegionState>()(
  persist(
    (set, get) => ({
      selectedRegion: null,
      setRegion: (region: Region) => {
        set({ selectedRegion: region });
      },
      getRegionName: (region: Region) => {
        if (typeof window === 'undefined') return region.name.en;
        try {
          const { useLanguageStore } = require('./language-store');
          const language = useLanguageStore.getState().language;
          return region.name[language] || region.name.en;
        } catch {
          return region.name.en;
        }
      },
    }),
    {
      name: 'region-storage',
    }
  )
);

