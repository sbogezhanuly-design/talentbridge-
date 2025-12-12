'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import { useLanguageStore } from '@/lib/language-store';
import { User, LogOut, Settings, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function NewHeader({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, logout, isAuthenticated } = useAuthStore();
  const { language, t } = useLanguageStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const translations: { [key: string]: { en: string; ru: string; kk: string } } = {
    login: { en: 'Login', ru: 'Войти', kk: 'Кіру' },
    register: { en: 'Sign Up', ru: 'Регистрация', kk: 'Тіркелу' },
    logout: { en: 'Logout', ru: 'Выйти', kk: 'Шығу' },
    profile: { en: 'Profile', ru: 'Профиль', kk: 'Профиль' },
    notifications: { en: 'Notifications', ru: 'Уведомления', kk: 'Хабарландырулар' },
  };

  const getTranslation = (key: string) => translations[key]?.[language] || translations[key]?.en || key;

  return (
    <header className="bg-white dark:bg-dark-800 shadow-md sticky top-0 z-40 border-b border-gray-200 dark:border-dark-600">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo */}
          <Link href="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            TalentBridge+
          </Link>

          {/* Right: User Menu */}
          <div className="flex items-center gap-4">
            {mounted && isAuthenticated() ? (
              <>
                <button
                  className="relative p-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                  aria-label={getTranslation('notifications')}
                >
                  <Bell size={20} />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                >
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                    {user?.firstName?.[0] || 'U'}
                  </div>
                  <span className="hidden md:inline font-medium">
                    {user?.firstName} {user?.lastName}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  <LogOut size={18} />
                  <span className="hidden md:inline">{getTranslation('logout')}</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                >
                  {getTranslation('login')}
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  {getTranslation('register')}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

