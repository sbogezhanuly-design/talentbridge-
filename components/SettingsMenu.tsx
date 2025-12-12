'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Settings, X } from 'lucide-react';
import { useLanguageStore } from '@/lib/language-store';
import { useRegionStore, kazakhstanRegions } from '@/lib/region-store';

export default function SettingsMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { language, setLanguage, t } = useLanguageStore();
  const { selectedRegion, setRegion, getRegionName } = useRegionStore();

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!mounted) {
    return (
      <button
        className="fixed top-4 left-4 z-50 p-2 bg-primary-600 text-white rounded-lg shadow-lg hover:bg-primary-700 transition"
        aria-label="Settings"
      >
        <Settings size={24} />
      </button>
    );
  }

  const modalContent = isOpen && typeof document !== 'undefined' ? (
    <div 
      className="fixed inset-0 z-[9999] bg-black bg-opacity-50 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div 
        className="bg-white dark:bg-dark-800 rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-dark-600 p-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
            {language === 'ru' ? 'Настройки' : language === 'kk' ? 'Баптаулар' : 'Settings'}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Language Selection */}
          <div>
            <label className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
              {language === 'ru' ? 'Язык' : language === 'kk' ? 'Тіл' : 'Language'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['en', 'ru', 'kk'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    language === lang
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                  }`}
                >
                  {lang === 'en' ? 'English' : lang === 'ru' ? 'Русский' : 'Қазақша'}
                </button>
              ))}
            </div>
          </div>

          {/* Region Selection */}
          <div>
            <label className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
              {language === 'ru' ? 'Регион (Область)' : language === 'kk' ? 'Аудан (Облыс)' : 'Region (Oblast)'}
            </label>
            <select
              value={selectedRegion?.id || ''}
              onChange={(e) => {
                const region = kazakhstanRegions.find((r) => r.id === e.target.value);
                if (region) setRegion(region);
              }}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
            >
              <option value="">
                {language === 'ru' ? 'Выберите регион' : language === 'kk' ? 'Ауданды таңдаңыз' : 'Select region'}
              </option>
              {kazakhstanRegions.map((region) => (
                <option key={region.id} value={region.id}>
                  {getRegionName(region)}
                </option>
              ))}
            </select>
            {selectedRegion && (
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {language === 'ru' ? 'Выбрано: ' : language === 'kk' ? 'Таңдалған: ' : 'Selected: '}
                {getRegionName(selectedRegion)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-50 p-2 bg-primary-600 text-white rounded-lg shadow-lg hover:bg-primary-700 transition"
        aria-label="Settings"
      >
        <Settings size={24} />
      </button>
      {typeof document !== 'undefined' && document.body && createPortal(modalContent, document.body)}
    </>
  );
}

