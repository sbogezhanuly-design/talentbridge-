'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { Project } from '@/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { DollarSign, Clock, User, CheckCircle } from 'lucide-react';
import { useAuthStore } from '@/lib/store';
import Link from 'next/link';

export default function ProjectDetailPage() {
  const params = useParams();
  const { user } = useAuthStore();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchProject();
    }
  }, [params.id]);

  const fetchProject = async () => {
    try {
      const response = await api.get(`/projects/${params.id}`);
      setProject(response.data);
    } catch (error) {
      console.error('Failed to fetch project:', error);
    } finally {
      setLoading(false);
    }
  };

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

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="text-center">Project not found</div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-gray-200">{project.title}</h1>
          
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                project.status === 'OPEN' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                project.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
              }`}>
                {project.status.replace('_', ' ')}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <DollarSign size={20} />
                <span className="font-semibold">{project.budget} {project.budgetCurrency}</span>
              </div>
              {project.timeline && (
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Clock size={20} />
                  <span>{project.timeline}</span>
                </div>
              )}
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Description</h2>
              <p className="text-gray-600 dark:text-gray-400 whitespace-pre-wrap">{project.description}</p>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {project.requiredSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {project.client && (
              <div className="border-t border-gray-200 dark:border-dark-700 pt-6">
                <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Client</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white">
                    {project.client.firstName[0]}{project.client.lastName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">
                      {project.client.firstName} {project.client.lastName}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{project.client.email}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {user && user.role === 'FREELANCER' && project.status === 'OPEN' && (
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-6">
              <Link
                href={`/projects/${project.id}/apply`}
                className="block w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition text-center"
              >
                Apply for Project
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

