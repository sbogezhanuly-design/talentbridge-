'use client';

import { useState, useEffect } from 'react';
import { Briefcase, MapPin, DollarSign, Clock, TrendingUp, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuthStore } from '@/lib/store';
import { useLanguageStore } from '@/lib/language-store';
import { useRegionStore } from '@/lib/region-store';
import api from '@/lib/api';
import Link from 'next/link';
import toast from 'react-hot-toast';

interface Job {
  id: string;
  title: string;
  description: string;
  companyName: string;
  location: string;
  region?: string;
  employmentType: string;
  salaryMin?: number;
  salaryMax?: number;
  currency: string;
  requiredSkills: string[];
  preferredSkills?: string[];
  compatibilityScore?: number;
  _count?: {
    applications: number;
  };
}

export default function JobsPage() {
  const { isAuthenticated, user } = useAuthStore();
  const { language, t } = useLanguageStore();
  const { selectedRegion } = useRegionStore();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [recommendations, setRecommendations] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'recommended'>('all');
  const [filters, setFilters] = useState({
    search: '',
    employmentType: '',
    region: selectedRegion?.code || '',
  });

  useEffect(() => {
    fetchJobs();
    if (isAuthenticated()) {
      fetchRecommendations();
    }
  }, [filters, isAuthenticated]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const params: any = { status: 'OPEN' };
      if (filters.search) params.search = filters.search;
      if (filters.employmentType) params.employmentType = filters.employmentType;
      if (filters.region) params.region = filters.region;

      const response = await api.get('/jobs', { params });
      setJobs(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const response = await api.get('/jobs/recommendations', { params: { limit: 10 } });
      setRecommendations(response.data || []);
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
    }
  };

  const handleQuickApply = async (jobId: string) => {
    if (!isAuthenticated()) {
      toast.error('Please login to apply');
      return;
    }

    try {
      await api.post('/applications', { jobId });
      toast.success('Application submitted successfully!');
      fetchRecommendations();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to apply');
    }
  };

  const translations: { [key: string]: { en: string; ru: string; kk: string } } = {
    title: { en: 'Job Matching & Recommendations', ru: 'Подбор вакансий и рекомендации', kk: 'Жұмыс таңдау және ұсыныстар' },
    allJobs: { en: 'All Jobs', ru: 'Все вакансии', kk: 'Барлық жұмыс орындары' },
    recommended: { en: 'Recommended for You', ru: 'Рекомендуется вам', kk: 'Сізге ұсынылады' },
    search: { en: 'Search jobs...', ru: 'Поиск вакансий...', kk: 'Жұмыс іздеу...' },
    apply: { en: 'Apply Now', ru: 'Подать заявку', kk: 'Қазір өтініш беру' },
    quickApply: { en: 'Quick Apply', ru: 'Быстрая заявка', kk: 'Жылдам өтініш' },
    compatibility: { en: 'Match', ru: 'Совпадение', kk: 'Сәйкестік' },
    applications: { en: 'applications', ru: 'заявок', kk: 'өтініштер' },
  };

  const getTranslation = (key: string) => translations[key]?.[language] || translations[key]?.en || key;

  const displayJobs = activeTab === 'recommended' && recommendations.length > 0 ? recommendations : jobs;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-800 dark:text-gray-200">{getTranslation('title')}</h1>
        </div>

        {/* Tabs */}
        {isAuthenticated() && recommendations.length > 0 && (
          <div className="flex gap-4 mb-6 border-b border-gray-200 dark:border-dark-600">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'all'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              {getTranslation('allJobs')}
            </button>
            <button
              onClick={() => setActiveTab('recommended')}
              className={`px-4 py-2 font-medium transition ${
                activeTab === 'recommended'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              {getTranslation('recommended')} ({recommendations.length})
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder={getTranslation('search')}
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
            />
            <select
              value={filters.employmentType}
              onChange={(e) => setFilters({ ...filters, employmentType: e.target.value })}
              className="px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-dark-700 dark:text-white"
            >
              <option value="">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
            </select>
            {selectedRegion && (
              <div className="px-4 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-gray-50 dark:bg-dark-700 text-gray-600 dark:text-gray-400">
                Region: {selectedRegion.name[language] || selectedRegion.name.en}
              </div>
            )}
          </div>
        </div>

        {/* Jobs List */}
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : displayJobs.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No jobs found. Try adjusting your filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {displayJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">{job.title}</h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">{job.companyName}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        {job.employmentType}
                      </div>
                      {job.salaryMin && (
                        <div className="flex items-center gap-1">
                          <DollarSign size={16} />
                          {job.salaryMin.toLocaleString()} - {job.salaryMax?.toLocaleString()} {job.currency}
                        </div>
                      )}
                      {job.compatibilityScore && (
                        <div className="flex items-center gap-1 text-primary-600">
                          <TrendingUp size={16} />
                          {job.compatibilityScore}% {getTranslation('compatibility')}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2">{job.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.requiredSkills.slice(0, 5).map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {job._count?.applications || 0} {getTranslation('applications')}
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/jobs/${job.id}`}
                      className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleQuickApply(job.id)}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                    >
                      {getTranslation('quickApply')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

