'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Users, Briefcase, BarChart3, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useRegionStore } from '@/lib/region-store';
import { useLanguageStore } from '@/lib/language-store';
import api from '@/lib/api';

interface DemandData {
  profession: string;
  jobOpenings: number;
  demandScore: number;
  averageSalary: number;
  growthRate: number;
}

export default function TalentDemandPage() {
  const { selectedRegion, getRegionName } = useRegionStore();
  const { language, t } = useLanguageStore();
  const [demandData, setDemandData] = useState<DemandData[]>([]);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    if (selectedRegion) {
      fetchDemandData();
    }
  }, [selectedRegion]);

  const fetchDemandData = async () => {
    setLoading(true);
    try {
      // Simulated API call - replace with actual endpoint
      // const response = await api.get(`/talent-demand/${selectedRegion?.code}`);
      
      // Mock data for demonstration
      const mockData: DemandData[] = [
        { profession: 'Software Developer', jobOpenings: 245, demandScore: 95, averageSalary: 450000, growthRate: 15 },
        { profession: 'Data Scientist', jobOpenings: 180, demandScore: 88, averageSalary: 550000, growthRate: 22 },
        { profession: 'DevOps Engineer', jobOpenings: 120, demandScore: 82, averageSalary: 500000, growthRate: 18 },
        { profession: 'UI/UX Designer', jobOpenings: 95, demandScore: 75, averageSalary: 380000, growthRate: 12 },
        { profession: 'Project Manager', jobOpenings: 150, demandScore: 78, averageSalary: 420000, growthRate: 10 },
        { profession: 'QA Engineer', jobOpenings: 110, demandScore: 70, averageSalary: 350000, growthRate: 8 },
      ];
      
      setDemandData(mockData);
      
      // Mock analytics
      setAnalytics({
        totalOpenings: mockData.reduce((sum, d) => sum + d.jobOpenings, 0),
        averageDemand: Math.round(mockData.reduce((sum, d) => sum + d.demandScore, 0) / mockData.length),
        topGrowth: mockData.sort((a, b) => b.growthRate - a.growthRate)[0],
      });
    } catch (error) {
      console.error('Failed to fetch demand data:', error);
    } finally {
      setLoading(false);
    }
  };

  const translations: { [key: string]: { en: string; ru: string; kk: string } } = {
    title: { en: 'TalentDemand AI', ru: 'TalentDemand AI', kk: 'TalentDemand AI' },
    subtitle: { en: 'In-Demand Specialists Ranking by Region', ru: 'Рейтинг востребованных специалистов по регионам', kk: 'Аудан бойынша сұраныстық мамандар рейтингі' },
    selectRegion: { en: 'Please select a region', ru: 'Пожалуйста, выберите регион', kk: 'Ауданды таңдаңыз' },
    profession: { en: 'Profession', ru: 'Профессия', kk: 'Кәсіп' },
    jobOpenings: { en: 'Job Openings', ru: 'Вакансии', kk: 'Жұмыс орындары' },
    demandScore: { en: 'Demand Score', ru: 'Показатель спроса', kk: 'Сұраныс көрсеткіші' },
    avgSalary: { en: 'Avg. Salary', ru: 'Средняя зарплата', kk: 'Орташа жалақы' },
    growthRate: { en: 'Growth Rate', ru: 'Темп роста', kk: 'Өсу қарқыны' },
    analytics: { en: 'Demand Analytics', ru: 'Аналитика спроса', kk: 'Сұраныс аналитикасы' },
    totalOpenings: { en: 'Total Job Openings', ru: 'Всего вакансий', kk: 'Жалпы жұмыс орындары' },
    avgDemand: { en: 'Average Demand Score', ru: 'Средний показатель спроса', kk: 'Орташа сұраныс көрсеткіші' },
    topGrowth: { en: 'Fastest Growing', ru: 'Самый быстрорастущий', kk: 'Ең жылдам өсіп келе жатқан' },
  };

  const getTranslation = (key: string) => translations[key]?.[language] || translations[key]?.en || key;

  if (!selectedRegion) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
        <Header />
        <main className="container mx-auto px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <MapPin size={64} className="mx-auto mb-4 text-gray-400" />
            <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-200">{getTranslation('title')}</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">{getTranslation('selectRegion')}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              {language === 'ru' 
                ? 'Откройте меню настроек в левом верхнем углу, чтобы выбрать регион'
                : language === 'kk'
                ? 'Ауданды таңдау үшін жоғарыдағы сол жақ бұрыштағы баптаулар менюсін ашыңыз'
                : 'Open the settings menu in the top-left corner to select a region'}
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-800 dark:text-gray-200">{getTranslation('title')}</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{getTranslation('subtitle')}</p>
          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
            <MapPin size={20} />
            <span className="font-medium">{getRegionName(selectedRegion)}</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">{getTranslation('loading') || 'Loading...'}</div>
        ) : (
          <>
            {/* Analytics Summary */}
            {analytics && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="text-primary-600" size={24} />
                    <h3 className="font-semibold text-gray-700 dark:text-gray-300">{getTranslation('totalOpenings')}</h3>
                  </div>
                  <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{analytics.totalOpenings}</p>
                </div>
                <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <BarChart3 className="text-primary-600" size={24} />
                    <h3 className="font-semibold text-gray-700 dark:text-gray-300">{getTranslation('avgDemand')}</h3>
                  </div>
                  <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{analytics.averageDemand}%</p>
                </div>
                <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="text-primary-600" size={24} />
                    <h3 className="font-semibold text-gray-700 dark:text-gray-300">{getTranslation('topGrowth')}</h3>
                  </div>
                  <p className="text-lg font-bold text-gray-800 dark:text-gray-200">{analytics.topGrowth.profession}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">+{analytics.topGrowth.growthRate}%</p>
                </div>
              </div>
            )}

            {/* Demand Ranking Table */}
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-dark-600">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                  {getTranslation('profession')} Ranking
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-dark-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        #
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {getTranslation('profession')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {getTranslation('jobOpenings')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {getTranslation('demandScore')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {getTranslation('avgSalary')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        {getTranslation('growthRate')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-dark-600">
                    {demandData.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-dark-700">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                          {index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 dark:text-gray-200">
                          {item.profession}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                          {item.jobOpenings}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-16 bg-gray-200 dark:bg-dark-600 rounded-full h-2 mr-2">
                              <div
                                className="bg-primary-600 h-2 rounded-full"
                                style={{ width: `${item.demandScore}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{item.demandScore}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                          ₸{item.averageSalary.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">
                            +{item.growthRate}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

