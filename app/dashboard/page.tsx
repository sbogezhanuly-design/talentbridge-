'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Project, Contract, SkillVerification } from '@/types';
import { Briefcase, FileText, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [verifications, setVerifications] = useState<SkillVerification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [projectsRes, contractsRes, skillsRes] = await Promise.all([
        api.get('/projects', { params: { take: 5 } }),
        api.get('/contracts', { params: { take: 5 } }),
        api.get('/skills/verifications', { params: { take: 5 } }),
      ]);
      setProjects(projectsRes.data.data);
      setContracts(contractsRes.data.data);
      setVerifications(skillsRes.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-800 dark:text-gray-200">
          Welcome back, {user.firstName}!
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400">Total Projects</p>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{projects.length}</p>
              </div>
              <Briefcase className="text-primary-600" size={40} />
            </div>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400">Active Contracts</p>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{contracts.length}</p>
              </div>
              <FileText className="text-primary-600" size={40} />
            </div>
          </div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400">Skill Verifications</p>
                <p className="text-3xl font-bold text-gray-800 dark:text-gray-200">{verifications.length}</p>
              </div>
              <CheckCircle className="text-primary-600" size={40} />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Recent Projects</h2>
            {loading ? (
              <p className="text-gray-600 dark:text-gray-400">Loading...</p>
            ) : projects.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">No projects yet</p>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="block p-4 border border-gray-200 dark:border-dark-700 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-700 transition"
                  >
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">{project.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{project.status}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Active Contracts</h2>
            {loading ? (
              <p className="text-gray-600 dark:text-gray-400">Loading...</p>
            ) : contracts.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">No contracts yet</p>
            ) : (
              <div className="space-y-4">
                {contracts.map((contract) => (
                  <div
                    key={contract.id}
                    className="p-4 border border-gray-200 dark:border-dark-700 rounded-lg"
                  >
                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">{contract.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {contract.status} • ${contract.totalAmount}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

