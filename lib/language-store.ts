import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'ru' | 'kk' | 'en';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.projects': { en: 'Projects', ru: 'Проекты', kk: 'Жобалар' },
  'nav.developers': { en: 'Find Developers', ru: 'Найти разработчиков', kk: 'Әзірлеушілерді табыңыз' },
  'nav.dashboard': { en: 'Dashboard', ru: 'Панель управления', kk: 'Басқару панелі' },
  'nav.profile': { en: 'Profile', ru: 'Профиль', kk: 'Профиль' },
  'nav.login': { en: 'Login', ru: 'Войти', kk: 'Кіру' },
  'nav.register': { en: 'Sign Up', ru: 'Регистрация', kk: 'Тіркелу' },
  'nav.logout': { en: 'Logout', ru: 'Выйти', kk: 'Шығу' },
  
  // Features
  'feature.talentDemand': { en: 'TalentDemand AI', ru: 'TalentDemand AI', kk: 'TalentDemand AI' },
  'feature.studentAnalysis': { en: 'Student Capability Analysis', ru: 'Анализ способностей студентов', kk: 'Студенттердің қабілеттерін талдау' },
  
  // Common
  'common.loading': { en: 'Loading...', ru: 'Загрузка...', kk: 'Жүктелуде...' },
  'common.error': { en: 'Error', ru: 'Ошибка', kk: 'Қате' },
  'common.save': { en: 'Save', ru: 'Сохранить', kk: 'Сақтау' },
  'common.cancel': { en: 'Cancel', ru: 'Отмена', kk: 'Болдырмау' },
};

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: (typeof window !== 'undefined' 
        ? (localStorage.getItem('language') as Language) || 'en'
        : 'en') as Language,
      setLanguage: (lang: Language) => {
        set({ language: lang });
        if (typeof window !== 'undefined') {
          localStorage.setItem('language', lang);
          document.documentElement.lang = lang;
        }
      },
      t: (key: string) => {
        const lang = get().language;
        return translations[key]?.[lang] || translations[key]?.['en'] || key;
      },
    }),
    {
      name: 'language-storage',
    }
  )
);

