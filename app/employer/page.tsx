'use client';

import { useState, useEffect } from 'react';
import { Plus, Briefcase, Users, TrendingUp, Eye, FileText } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuthStore } from '@/lib/store';
import { useLanguageStore } from '@/lib/language-store';
import api from '@/lib/api';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface Job {
  id: string;
  title: string;
  companyName: string;
  status: string;
  views: number;
  applicationsCount: number;
  createdAt: string;
}

interface Application {
  id: string;
  status: string;
  compatibilityScore?: number;
  candidate: {
    id: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  job: {
    title: string;
  };
  createdAt: string;
}

export default function EmployerDashboardPage() {
  const { isAuthenticated, user } = useAuthStore();
  const { language, t } = useLanguageStore();
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    openJobs: 0,
    totalApplications: 0,
    avgCompatibility: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated() || (user?.role !== 'EMPLOYER' && user?.role !== 'RECRUITER')) {
      router.push('/');
      return;
    }
    fetchData();
  }, [isAuthenticated, user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [jobsRes, appsRes] = await Promise.all([
        api.get('/jobs', { params: { status: 'OPEN' } }),
        api.get('/applications'),
      ]);

      const jobsData = jobsRes.data.data || [];
      const appsData = appsRes.data || [];

      setJobs(jobsData);
      setApplications(appsData);

      // Calculate stats
      const openJobs = jobsData.filter((j: Job) => j.status === 'OPEN').length;
      const totalApps = appsData.length;
      const avgCompat = appsData.length > 0
        ? appsData.reduce((sum: number, app: Application) => sum + (app.compatibilityScore || 0), 0) / appsData.length
        : 0;

      setStats({
        totalJobs: jobsData.length,
        openJobs,
        totalApplications: totalApps,
        avgCompatibility: Math.round(avgCompat),
      });
    } catch (error) {
      console.error('Failed to fetch data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const translations: { [key: string]: { en: string; ru: string; kk: string } } = {
    title: { en: 'Employer Dashboard', ru: 'Панель работодателя', kk: 'Жұмыс беруші панелі' },
    postJob: { en: 'Post New Job', ru: 'Опубликовать вакансию', kk: 'Жаңа жұмыс орнын жариялау' },
    totalJobs: { en: 'Total Jobs', ru: 'Всего вакансий', kk: 'Жалпы жұмыс орындары' },
    openJobs: { en: 'Open Jobs', ru: 'Открытые вакансии', kk: 'Ашық жұмыс орындары' },
    applications: { en: 'Applications', ru: 'Заявки', kk: 'Өтініштер' },
    avgMatch: { en: 'Avg. Match Score', ru: 'Средний балл совпадения', kk: 'Орташа сәйкестік баллы' },
    recentJobs: { en: 'Recent Job Postings', ru: 'Недавние вакансии', kk: 'Соңғы жұмыс орналары' },
    recentApplications: { en: 'Recent Applications', ru: 'Недавние заявки', kk: 'Соңғы өтініштер' },
    viewAll: { en: 'View All', ru: 'Посмотреть все', kk: 'Барлығын көру' },
  };

  const getTranslation = (key: string) => translations[key]?.[language] || translations[key]?.en || key;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="text-center">Loading...</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">{getTranslation('title')}</h1>
          <Link
            href="/jobs/create"
            className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition flex items-center gap-2"
          >
            <Plus size={20} />
            {getTranslation('postJob')}
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Briefcase className="text-primary-600" size={24} />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">{getTranslation('totalJobs')}</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{stats.totalJobs}</p>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="text-green-600" size={24} />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">{getTranslation('openJobs')}</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{stats.openJobs}</p>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="text-blue-600" size={24} />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">{getTranslation('applications')}</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{stats.totalApplications}</p>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Eye className="text-purple-600" size={24} />
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">{getTranslation('avgMatch')}</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{stats.avgCompatibility}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Jobs */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{getTranslation('recentJobs')}</h2>
              <Link href="/jobs" className="text-primary-600 hover:underline text-sm">
                {getTranslation('viewAll')}
              </Link>
            </div>
            <div className="space-y-4">
              {jobs.slice(0, 5).map((job) => (
                <div key={job.id} className="border-b border-gray-200 dark:border-dark-600 pb-4 last:border-0">
                  <Link href={`/jobs/${job.id}`} className="block">
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">{job.title}</h3>
                    <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <span>{job.views} views</span>
                      <span>{job.applicationsCount} applications</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Applications */}
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{getTranslation('recentApplications')}</h2>
              <Link href="/applications" className="text-primary-600 hover:underline text-sm">
                {getTranslation('viewAll')}
              </Link>
            </div>
            <div className="space-y-4">
              {applications.slice(0, 5).map((app) => (
                <div key={app.id} className="border-b border-gray-200 dark:border-dark-600 pb-4 last:border-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-semibold">
                        {app.candidate.firstName[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-200">
                          {app.candidate.firstName} {app.candidate.lastName}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{app.job.title}</p>
                      </div>
                    </div>
                    {app.compatibilityScore && (
                      <div className="text-right">
                        <p className="text-sm font-semibold text-primary-600">{app.compatibilityScore}%</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Match</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

