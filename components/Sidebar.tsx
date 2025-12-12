'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import { useLanguageStore } from '@/lib/language-store';
import {
  LayoutDashboard,
  TrendingUp,
  Brain,
  Briefcase,
  BookOpen,
  MessageSquare,
  User,
  Settings,
  X,
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { isAuthenticated, user } = useAuthStore();
  const { language, t } = useLanguageStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const translations: { [key: string]: { en: string; ru: string; kk: string } } = {
    dashboard: { en: 'Dashboard', ru: 'Панель управления', kk: 'Басқару панелі' },
    talentDemand: { en: 'TalentDemand AI', ru: 'TalentDemand AI', kk: 'TalentDemand AI' },
    studentAnalysis: { en: 'Student Analysis', ru: 'Анализ студента', kk: 'Студент талдауы' },
    jobMatching: { en: 'Job Matching', ru: 'Подбор вакансий', kk: 'Жұмыс таңдау' },
    learningPaths: { en: 'Learning Paths', ru: 'Обучающие пути', kk: 'Оқу жолдары' },
    courses: { en: 'Courses', ru: 'Курсы', kk: 'Курстар' },
    messages: { en: 'Messages', ru: 'Сообщения', kk: 'Хабарламалар' },
    profile: { en: 'Profile', ru: 'Профиль', kk: 'Профиль' },
    settings: { en: 'Settings', ru: 'Настройки', kk: 'Баптаулар' },
  };

  const getTranslation = (key: string) => {
    if (!mounted) return translations[key]?.en || key;
    return translations[key]?.[language] || translations[key]?.en || key;
  };

  const menuItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'dashboard', auth: true },
    { href: '/talent-demand', icon: TrendingUp, label: 'talentDemand', auth: false },
    { href: '/student-analysis', icon: Brain, label: 'studentAnalysis', auth: true },
    { href: '/jobs', icon: Briefcase, label: 'jobMatching', auth: true },
    { href: '/learning-paths', icon: BookOpen, label: 'learningPaths', auth: true },
    { href: '/courses', icon: BookOpen, label: 'courses', auth: true },
    { href: '/messages', icon: MessageSquare, label: 'messages', auth: true },
    { href: '/profile', icon: User, label: 'profile', auth: true },
    { href: '/settings', icon: Settings, label: 'settings', auth: true },
  ];

  const filteredItems = menuItems.filter((item) => !item.auth || (mounted && isAuthenticated()));

  if (!mounted) return null;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white dark:bg-dark-800 shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static lg:z-auto w-64`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-dark-600 lg:hidden">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">Menu</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <X size={24} />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{getTranslation(item.label)}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Info (if authenticated) */}
          {mounted && isAuthenticated() && user && (
            <div className="p-4 border-t border-gray-200 dark:border-dark-600">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold">
                  {user.firstName?.[0] || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {user.email || user.phoneNumber}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

